const BREVO_API = 'https://api.brevo.com/v3'

function listId(envVar: string): number {
  return parseInt(process.env[envVar] || '0', 10)
}

export const BREVO_LISTS = {
  NEWSLETTER: () => listId('BREVO_LIST_NEWSLETTER'),
  QUOTES:     () => listId('BREVO_LIST_QUOTES'),
  CONTACTS:   () => listId('BREVO_LIST_CONTACTS'),
  MAGNETS:    () => listId('BREVO_LIST_MAGNETS'),
}

const COURSE_LIST_ENV: Record<string, string> = {
  BREVO_LIST_COURSE_TAX:         'Tax Compliance 101',
  BREVO_LIST_COURSE_BOOKKEEPING: 'Bookkeeping Basics',
  BREVO_LIST_COURSE_PAYROLL:     'Payroll Mastery',
  BREVO_LIST_COURSE_VAT:         'VAT Registration Guide',
  BREVO_LIST_COURSE_YEAREND:     'Year-End Tax Planning',
}

export function getCourseListMap(): Record<number, string> {
  const map: Record<number, string> = {}
  for (const [envKey, name] of Object.entries(COURSE_LIST_ENV)) {
    const id = listId(envKey)
    if (id > 0) map[id] = name
  }
  return map
}

export async function syncContactToBrevo(
  email: string,
  name: string,
  attributes: Record<string, string | number | boolean> = {},
  listIds: number[] = []
) {
  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) return

  const [firstName, ...rest] = name.trim().split(' ')
  const lastName = rest.join(' ')

  const validIds = listIds.filter((id) => id > 0)

  const res = await fetch(`${BREVO_API}/contacts`, {
    method: 'POST',
    headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email,
      attributes: { FIRSTNAME: firstName, LASTNAME: lastName, ...attributes },
      listIds: validIds,
      updateEnabled: true,
    }),
  })

  if (!res.ok && res.status !== 204) {
    const err = await res.json().catch(() => ({}))
    console.error('Brevo contact sync failed:', err)
  }
}

export async function getContactBrevoLists(email: string): Promise<number[]> {
  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) return []

  const res = await fetch(
    `${BREVO_API}/contacts/${encodeURIComponent(email)}`,
    { headers: { 'api-key': apiKey } }
  )

  if (!res.ok) return []
  const data = await res.json()
  return data.listIds ?? []
}

export async function removeContactFromBrevoList(email: string, listId: number) {
  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey || listId <= 0) return

  await fetch(`${BREVO_API}/contacts/lists/${listId}/contacts/remove`, {
    method: 'POST',
    headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ emails: [email] }),
  })
}
