'use server'

import { sendEmail, leadMagnetDownloadTemplate } from '@/lib/email'
import { saveLead } from '@/app/actions/leads'
import { recordLeadMagnetDownload, getLeadMagnetBySlug } from '@/app/actions/lead-magnets'
import { supabaseServer } from '@/lib/supabase-server'
import { syncContactToBrevo, BREVO_LISTS } from '@/lib/brevo-contacts'

export interface DownloadRequestData {
  email: string
  name?: string
  magnetSlug: string
}

export async function requestLeadMagnetDownload(data: DownloadRequestData) {
  try {
    // Validate input
    if (!data.email || !data.magnetSlug) {
      return {
        success: false,
        error: 'Email and resource are required',
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        error: 'Please enter a valid email address',
      }
    }

    // Get the lead magnet details
    let magnet
    try {
      magnet = await getLeadMagnetBySlug(data.magnetSlug)
    } catch (err) {
      console.error('Failed to fetch lead magnet:', err)
      return {
        success: false,
        error: 'Resource not found',
      }
    }

    // Extract name from email if not provided
    const subscriberName = data.name || data.email.split('@')[0]

    // Check if lead already exists
    const { data: existingLead, error: fetchError } = await supabaseServer
      .from('leads')
      .select('id, lead_magnet_interests')
      .eq('email', data.email)
      .eq('form_type', 'lead-magnet')
      .maybeSingle()

    if (fetchError && fetchError.code !== 'PGRST116') {
      console.error('Error checking existing lead:', fetchError)
      return {
        success: false,
        error: 'Failed to process request',
      }
    }

    let leadId: number

    if (existingLead) {
      // Lead exists, update their interests
      leadId = existingLead.id
      const currentInterests = existingLead.lead_magnet_interests || []
      const magnetId = magnet.id.toString()

      // Add to interests if not already there
      if (!currentInterests.includes(magnetId)) {
        const { error: updateError } = await supabaseServer
          .from('leads')
          .update({
            lead_magnet_interests: [...currentInterests, magnetId],
            lead_magnet_count: currentInterests.length + 1,
            last_magnet_download: new Date().toISOString(),
          })
          .eq('id', leadId)

        if (updateError) {
          console.error('Error updating lead interests:', updateError)
          return {
            success: false,
            error: 'Failed to process request',
          }
        }
      }
    } else {
      // Create new lead
      try {
        const savedLead = await saveLead({
          name: subscriberName,
          email: data.email,
          form_type: 'lead-magnet',
          lead_magnet_interests: [magnet.id.toString()],
        })

        if (Array.isArray(savedLead) && savedLead[0]) {
          leadId = (savedLead[0] as any).id
        } else if (savedLead && 'id' in savedLead) {
          leadId = (savedLead as any).id
        } else {
          throw new Error('Failed to save lead')
        }
      } catch (err) {
        console.error('Failed to create lead:', err)
        return {
          success: false,
          error: 'Failed to process request',
        }
      }
    }

    // Record the download and sync to Brevo
    try {
      await recordLeadMagnetDownload(leadId, magnet.id)
      await syncContactToBrevo(subscriberName, data.email, { FORM_TYPE: 'lead-magnet' }, [BREVO_LISTS.MAGNETS()])
    } catch (err) {
      console.error('Failed to record download:', err)
    }

    // Send download confirmation email with file links
    // Note: file_url should be set in your database and point to actual files
    const emailResult = await sendEmail({
      to: data.email,
      subject: `Your ${magnet.title} is Ready to Download`,
      html: leadMagnetDownloadTemplate(
        subscriberName,
        magnet.title,
        magnet.file_type === 'pdf' ? magnet.file_url : undefined,
        magnet.file_type === 'excel' ? magnet.file_url : undefined
      ),
    })

    if (!emailResult.success) {
      console.error('Failed to send download email:', emailResult.error)
      return {
        success: false,
        error: 'Failed to send download link. Please try again.',
      }
    }

    return {
      success: true,
      message: `Check your email at ${data.email} for download links to ${magnet.title}`,
      leadId,
    }
  } catch (error) {
    console.error('Lead magnet download error:', error)
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again.',
    }
  }
}
