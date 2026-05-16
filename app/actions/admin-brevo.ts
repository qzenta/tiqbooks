'use server'

export interface BrevoContact {
  email: string
  attributes: {
    FIRSTNAME?: string
    LASTNAME?: string
    FORM_TYPE?: string
    COMPANY?: string
    LEAD_STATUS?: string
  }
  listIds: number[]
  createdAt: string
  modifiedAt: string
}

export async function getBrevoContacts(): Promise<BrevoContact[]> {
  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) return []

  const res = await fetch(
    'https://api.brevo.com/v3/contacts?limit=100&sort=desc',
    { headers: { 'api-key': apiKey }, cache: 'no-store' }
  )

  if (!res.ok) return []
  const data = await res.json()
  return data.contacts ?? []
}

export async function updateBrevoContactStatus(email: string, status: string) {
  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) return { success: false }

  const res = await fetch(
    `https://api.brevo.com/v3/contacts/${encodeURIComponent(email)}`,
    {
      method: 'PUT',
      headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ attributes: { LEAD_STATUS: status } }),
    }
  )

  return { success: res.ok }
}
