'use server'

import { supabaseServer } from '@/lib/supabase-server'

export interface Lead {
  id: number
  name: string
  email: string
  form_type: 'contact' | 'quote' | 'newsletter' | 'lead-magnet'
  message?: string
  services_interested?: string[] | null
  status: 'new' | 'contacted' | 'converted' | 'declined'
  created_at: string
  updated_at: string
}

export async function saveLead(data: {
  name: string
  email: string
  form_type: 'contact' | 'quote' | 'newsletter' | 'lead-magnet'
  message?: string
  services_interested?: string[]
  lead_magnet_interests?: string[]
}) {
  try {
    const { data: lead, error } = await supabaseServer
      .from('leads')
      .insert([
        {
          name: data.name,
          email: data.email,
          form_type: data.form_type,
          message: data.message || null,
          services_interested: data.services_interested || null,
          lead_magnet_interests: data.lead_magnet_interests || null,
          status: 'new',
        },
      ])
      .select()

    if (error) {
      console.error('Error saving lead:', error)
      throw new Error(`Failed to save lead: ${error.message}`)
    }

    return lead
  } catch (error) {
    console.error('saveLead error:', error)
    throw error
  }
}

export async function getLeads(filters?: {
  status?: string
  form_type?: string
  dateFrom?: string
  dateTo?: string
}) {
  try {
    let query = supabaseServer.from('leads').select('*')

    if (filters?.status) {
      query = query.eq('status', filters.status)
    }

    if (filters?.form_type) {
      query = query.eq('form_type', filters.form_type)
    }

    if (filters?.dateFrom) {
      query = query.gte('created_at', filters.dateFrom)
    }

    if (filters?.dateTo) {
      query = query.lte('created_at', filters.dateTo)
    }

    const { data, error } = await query.order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching leads:', error)
      throw new Error(`Failed to fetch leads: ${error.message}`)
    }

    return data as Lead[]
  } catch (error) {
    console.error('getLeads error:', error)
    throw error
  }
}

export async function updateLeadStatus(id: number, status: string) {
  try {
    const { data, error } = await supabaseServer
      .from('leads')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()

    if (error) {
      console.error('Error updating lead:', error)
      throw new Error(`Failed to update lead: ${error.message}`)
    }

    return data
  } catch (error) {
    console.error('updateLeadStatus error:', error)
    throw error
  }
}

export async function getLeadById(id: number) {
  try {
    const { data, error } = await supabaseServer
      .from('leads')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('Error fetching lead:', error)
      throw new Error(`Failed to fetch lead: ${error.message}`)
    }

    return data as Lead
  } catch (error) {
    console.error('getLeadById error:', error)
    throw error
  }
}
