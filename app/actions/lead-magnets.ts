'use server'

import { supabaseServer } from '@/lib/supabase-server'
import { sendEmail } from '@/lib/email'

export interface LeadMagnet {
  id: number
  title: string
  description: string
  slug: string
  category: 'tax' | 'bookkeeping' | 'payroll' | 'vat' | 'year-end'
  file_type: 'pdf' | 'excel'
  file_url?: string
  download_count: number
  created_at: string
}

export async function getAllLeadMagnets() {
  try {
    const { data, error } = await supabaseServer
      .from('lead_magnets')
      .select('*')
      .order('category', { ascending: true })
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching lead magnets:', error)
      throw new Error(`Failed to fetch lead magnets: ${error.message}`)
    }

    return data as LeadMagnet[]
  } catch (error) {
    console.error('getAllLeadMagnets error:', error)
    throw error
  }
}

export async function getLeadMagnetBySlug(slug: string) {
  try {
    const { data, error } = await supabaseServer
      .from('lead_magnets')
      .select('*')
      .eq('slug', slug)
      .single()

    if (error) {
      console.error('Error fetching lead magnet:', error)
      throw new Error(`Failed to fetch lead magnet: ${error.message}`)
    }

    return data as LeadMagnet
  } catch (error) {
    console.error('getLeadMagnetBySlug error:', error)
    throw error
  }
}

export async function getLeadMagnetsByCategory(category: string) {
  try {
    const { data, error } = await supabaseServer
      .from('lead_magnets')
      .select('*')
      .eq('category', category)
      .order('file_type', { ascending: true })

    if (error) {
      console.error('Error fetching magnets by category:', error)
      throw new Error(`Failed to fetch magnets: ${error.message}`)
    }

    return data as LeadMagnet[]
  } catch (error) {
    console.error('getLeadMagnetsByCategory error:', error)
    throw error
  }
}

export async function recordLeadMagnetDownload(leadId: number, magnetId: number) {
  try {
    // Record the download
    const { error: downloadError } = await supabaseServer
      .from('lead_magnet_downloads')
      .insert([
        {
          lead_id: leadId,
          lead_magnet_id: magnetId,
        },
      ])

    if (downloadError) {
      console.error('Error recording download:', downloadError)
      throw new Error(`Failed to record download: ${downloadError.message}`)
    }

    // First, get the current download count
const { data: currentMagnet, error: fetchError } = await supabaseServer
  .from('lead_magnets')
  .select('download_count')
  .eq('id', magnetId)
  .single()

if (fetchError) {
  console.error('Error fetching magnet for count:', fetchError)
  return {
    success: false,
    error: 'Failed to process download',
  }
}

// Increment the download count
const newCount = (currentMagnet?.download_count || 0) + 1

const { error: updateError } = await supabaseServer
  .from('lead_magnets')
  .update({ download_count: newCount })
  .eq('id', magnetId)
    if (updateError) {
      console.error('Error updating download count:', updateError)
      // Don't throw - download was recorded even if count failed
    }

    return { success: true }
  } catch (error) {
    console.error('recordLeadMagnetDownload error:', error)
    throw error
  }
}

export async function trackLeadMagnetInterest(leadId: number, magnetIds: number[]) {
  try {
    // Get current lead data
    const { data: lead, error: fetchError } = await supabaseServer
      .from('leads')
      .select('lead_magnet_interests')
      .eq('id', leadId)
      .single()

    if (fetchError) {
      console.error('Error fetching lead:', fetchError)
      throw new Error(`Failed to fetch lead: ${fetchError.message}`)
    }

    // Merge interests (avoid duplicates)
    const currentInterests = lead?.lead_magnet_interests || []
    const mergedInterests = Array.from(new Set([...currentInterests, ...magnetIds.map(String)]))

    // Update lead with interests
    const { error: updateError } = await supabaseServer
      .from('leads')
      .update({
        lead_magnet_interests: mergedInterests,
        lead_magnet_count: mergedInterests.length,
      })
      .eq('id', leadId)

    if (updateError) {
      console.error('Error updating lead interests:', updateError)
      throw new Error(`Failed to update interests: ${updateError.message}`)
    }

    return { success: true }
  } catch (error) {
    console.error('trackLeadMagnetInterest error:', error)
    throw error
  }
}

export async function getLeadMagnetDownloads(leadId: number) {
  try {
    const { data, error } = await supabaseServer
      .from('lead_magnet_downloads')
      .select(`
        *,
        lead_magnets (
          id,
          title,
          slug,
          category,
          file_type
        )
      `)
      .eq('lead_id', leadId)
      .order('downloaded_at', { ascending: false })

    if (error) {
      console.error('Error fetching downloads:', error)
      throw new Error(`Failed to fetch downloads: ${error.message}`)
    }

    return data
  } catch (error) {
    console.error('getLeadMagnetDownloads error:', error)
    throw error
  }
}
