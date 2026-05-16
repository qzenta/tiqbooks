'use server'

import { supabaseServer } from '@/lib/supabase-server'
import { sendEmail, quoteFollowupTemplate } from '@/lib/email'
import { type Lead } from '@/app/actions/leads'

export async function sendQuoteFollowups() {
  try {
    // Find all quote leads from 48+ hours ago that haven't been followed up
    const now = new Date()
    const fortyEightHoursAgo = new Date(now.getTime() - 48 * 60 * 60 * 1000)

    const { data: pendingLeads, error } = await supabaseServer
      .from('leads')
      .select('*')
      .eq('form_type', 'quote')
      .eq('follow_up_email_sent', false)
      .lte('created_at', fortyEightHoursAgo.toISOString())
      .order('created_at', { ascending: true })

    if (error) {
      console.error('Error fetching pending leads:', error)
      return { success: false, error: error.message, sent: 0 }
    }

    if (!pendingLeads || pendingLeads.length === 0) {
      console.log('No pending quote follow-ups')
      return { success: true, sent: 0, message: 'No pending quote follow-ups' }
    }

    console.log(`Found ${pendingLeads.length} quote leads for follow-up`)

    let sentCount = 0
    const failedLeads: number[] = []

    // Send follow-up emails
    for (const lead of pendingLeads) {
      try {
        // Extract company name from message if available
        const company = lead.message?.split('\n')[0] || lead.name

        const emailResult = await sendEmail({
          to: lead.email,
          subject: `Following Up: Your Quote Request from ${new Date(lead.created_at).toLocaleDateString()}`,
          html: quoteFollowupTemplate(lead.name, company),
        })

        if (!emailResult.success) {
          console.error(`Failed to send follow-up to lead ${lead.id}:`, emailResult.error)
          failedLeads.push(lead.id)
          continue
        }

        // Mark as follow-up sent
        const { error: updateError } = await supabaseServer
          .from('leads')
          .update({
            follow_up_email_sent: true,
            follow_up_sent_at: new Date().toISOString(),
          })
          .eq('id', lead.id)

        if (updateError) {
          console.error(`Failed to update lead ${lead.id}:`, updateError)
          failedLeads.push(lead.id)
          continue
        }

        sentCount++
        console.log(`Follow-up sent to lead ${lead.id} (${lead.email})`)
      } catch (err) {
        console.error(`Error processing lead ${lead.id}:`, err)
        failedLeads.push(lead.id)
      }
    }

    return {
      success: true,
      sent: sentCount,
      failed: failedLeads.length,
      message: `Sent ${sentCount} follow-ups${failedLeads.length > 0 ? `, ${failedLeads.length} failed` : ''}`,
    }
  } catch (error) {
    console.error('sendQuoteFollowups error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      sent: 0,
    }
  }
}

export async function sendAdminAlert(leadId: number, leadEmail: string, company: string) {
  try {
    const alertHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #d97706;">🚨 New High-Priority Lead</h2>
        <p>A new quote request just came in!</p>

        <div style="background: #fef3c7; border-left: 4px solid #d97706; padding: 16px; margin: 20px 0;">
          <p><strong>Lead ID:</strong> ${leadId}</p>
          <p><strong>Email:</strong> ${leadEmail}</p>
          <p><strong>Company:</strong> ${company}</p>
          <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
        </div>

        <a href="https://tiqbooks.com/admin/leads" style="display: inline-block; background: #d97706; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: 600;">View Lead</a>
      </div>
    `

    const result = await sendEmail({
      to: 'info@tiqbooks.com',
      subject: `🚨 New Quote Request from ${company}`,
      html: alertHtml,
    })

    return result
  } catch (error) {
    console.error('sendAdminAlert error:', error)
    return { success: false, error }
  }
}
