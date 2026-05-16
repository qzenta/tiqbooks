'use server'

import { supabaseServer } from '@/lib/supabase-server'
import { sendEmail, weeklyDigestTemplate } from '@/lib/email'
import { scoreLeads, getSegmentTip } from '@/lib/lead-scoring'
import { type Lead as ScoringLead } from '@/app/actions/leads'
import { getRelevantBlogPosts, getFeaturedBlogPosts } from '@/lib/blog'

export interface Lead {
  id: string
  name: string
  email: string
  services_interested?: string[] | null
  lead_score?: number | null
  segment?: 'premium' | 'standard' | 'basic' | null
  created_at: string
}
export async function sendWeeklyNewsletter() {
  try {
    // Get all active newsletter subscribers with full data
    const { data: subscribers, error } = await supabaseServer
      .from('leads')
      .select('id, name, email, services_interested, lead_score, segment, created_at, message, form_type')
      .eq('form_type', 'newsletter')
      .eq('newsletter_subscribed', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching subscribers:', error)
      return { success: false, error: error.message, sent: 0 }
    }

    if (!subscribers || subscribers.length === 0) {
      console.log('No active newsletter subscribers')
      return { success: true, sent: 0, message: 'No active subscribers' }
    }

    console.log(`Found ${subscribers.length} newsletter subscribers`)

    let sentCount = 0
    const failedEmails: string[] = []

    // Send personalized digest to each subscriber
    for (const subscriber of subscribers) {
      try {
        // Determine segment - use stored segment or calculate it
        let segment: 'premium' | 'standard' | 'basic' = subscriber.segment || 'basic'
        if (!subscriber.segment) {
          const scored = scoreLeads(subscriber as unknown as ScoringLead)
          segment = scored.segment
        }

        // Get services interested
        const services = subscriber.services_interested || []

        // Get personalized blog posts based on service interests
        const relevantPosts = getRelevantBlogPosts(services, 3)
        const postsToSend = relevantPosts.length > 0 ? relevantPosts : getFeaturedBlogPosts(3)

        // Get personalized tip based on segment and services
        const personalisedTip = getSegmentTip(segment, services)

        const emailResult = await sendEmail({
          to: subscriber.email,
          subject: `Tiqbooks Weekly Digest - Tax Tips & Best Practices`,
          html: weeklyDigestTemplate(subscriber.name, postsToSend, personalisedTip),
        })

        if (!emailResult.success) {
          console.error(`Failed to send to ${subscriber.email}:`, emailResult.error)
          failedEmails.push(subscriber.email)
          continue
        }

        sentCount++
        console.log(`Personalized weekly digest sent to ${subscriber.email} (${segment} - ${services.length} services)`)
      } catch (err) {
        console.error(`Error sending to subscriber ${subscriber.id}:`, err)
        failedEmails.push(subscriber.email)
      }
    }

    return {
      success: true,
      sent: sentCount,
      failed: failedEmails.length,
      message: `Sent ${sentCount} digests${failedEmails.length > 0 ? `, ${failedEmails.length} failed` : ''}`,
    }
  } catch (error) {
    console.error('sendWeeklyNewsletter error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      sent: 0,
    }
  }
}

export async function unsubscribeFromNewsletter(email: string) {
  try {
    const { error } = await supabaseServer
      .from('leads')
      .update({
        newsletter_subscribed: false,
        unsubscribed_at: new Date().toISOString(),
      })
      .eq('email', email)
      .eq('form_type', 'newsletter')

    if (error) {
      console.error('Error unsubscribing:', error)
      return { success: false, error: error.message }
    }

    return { success: true, message: 'You have been unsubscribed from our newsletter.' }
  } catch (error) {
    console.error('unsubscribeFromNewsletter error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}
