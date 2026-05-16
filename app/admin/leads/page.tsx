'use client'

import { useEffect, useState } from 'react'
import { getBrevoContacts, updateBrevoContactStatus, type BrevoContact } from '@/app/actions/admin-brevo'

const TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  quote:         { bg: '#fff3cd', color: '#856404' },
  newsletter:    { bg: '#d1ecf1', color: '#0c5460' },
  'lead-magnet': { bg: '#e8d5f5', color: '#5b21b6' },
  contact:       { bg: '#e8f5e9', color: '#155724' },
}

const STATUS_COLORS: Record<string, string> = {
  new:       '#fff3cd',
  contacted: '#d1ecf1',
  converted: '#d4edda',
  declined:  '#f8d7da',
}

export default function AdminLeads() {
  const [contacts, setContacts] = useState<BrevoContact[]>([])
  const [filtered, setFiltered] = useState<BrevoContact[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState({ form_type: '', status: '' })

  useEffect(() => { load() }, [])

  useEffect(() => {
    let list = contacts
    if (filters.form_type) list = list.filter(c => c.attributes.FORM_TYPE === filters.form_type)
    if (filters.status) list = list.filter(c => (c.attributes.LEAD_STATUS || 'new') === filters.status)
    setFiltered(list)
  }, [contacts, filters])

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const data = await getBrevoContacts()
      setContacts(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load contacts')
    } finally {
      setLoading(false)
    }
  }

  async function handleStatusChange(email: string, status: string) {
    await updateBrevoContactStatus(email, status)
    setContacts(contacts.map(c =>
      c.email === email ? { ...c, attributes: { ...c.attributes, LEAD_STATUS: status } } : c
    ))
  }

  const cell: React.CSSProperties = { padding: '0.85rem 1rem', verticalAlign: 'middle' }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '2rem' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ color: '#1a1a1a', margin: 0 }}>Lead Management</h1>
          <span style={{ fontSize: '0.85rem', color: '#888', background: '#e8f5e9', padding: '0.3rem 0.8rem', borderRadius: '12px', border: '1px solid #c3e6cb' }}>
            Powered by Brevo
          </span>
        </div>

        {/* Filters */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {[
              { label: 'Filter by Type', key: 'form_type', options: [['', 'All Types'], ['contact', 'Contact Form'], ['quote', 'Quote Request'], ['newsletter', 'Newsletter'], ['lead-magnet', 'Lead Magnet']] },
              { label: 'Filter by Status', key: 'status', options: [['', 'All Statuses'], ['new', 'New'], ['contacted', 'Contacted'], ['converted', 'Converted'], ['declined', 'Declined']] },
            ].map(({ label, key, options }) => (
              <div key={key}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>{label}</label>
                <select
                  value={filters[key as keyof typeof filters]}
                  onChange={(e) => setFilters({ ...filters, [key]: e.target.value })}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.95rem' }}
                >
                  {options.map(([val, lbl]) => <option key={val} value={val}>{lbl}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>

        {error && (
          <div style={{ backgroundColor: '#ffebee', color: '#c62828', padding: '1rem', borderRadius: '4px', marginBottom: '2rem' }}>
            {error} {!process.env.NEXT_PUBLIC_BREVO_KEY_SET && '— BREVO_API_KEY not yet configured'}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>Loading from Brevo…</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
            {contacts.length === 0 ? 'No contacts yet — or BREVO_API_KEY not set' : 'No contacts match filters'}
          </div>
        ) : (
          <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
                    {['Name', 'Email', 'Type', 'Company', 'Date', 'Status', 'Brevo'].map(h => (
                      <th key={h} style={{ ...cell, fontWeight: '600', color: '#333', textAlign: 'left' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c) => {
                    const name = [c.attributes.FIRSTNAME, c.attributes.LASTNAME].filter(Boolean).join(' ') || c.email.split('@')[0]
                    const formType = c.attributes.FORM_TYPE || 'contact'
                    const status = c.attributes.LEAD_STATUS || 'new'
                    const typeColor = TYPE_COLORS[formType] ?? { bg: '#f3f4f6', color: '#374151' }

                    return (
                      <tr key={c.email} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ ...cell, fontWeight: '500', color: '#333' }}>{name}</td>
                        <td style={{ ...cell, color: '#666', fontSize: '0.9rem' }}>{c.email}</td>
                        <td style={cell}>
                          <span style={{ display: 'inline-block', padding: '0.2rem 0.65rem', backgroundColor: typeColor.bg, color: typeColor.color, borderRadius: '4px', fontSize: '0.82rem', fontWeight: '500' }}>
                            {formType}
                          </span>
                        </td>
                        <td style={{ ...cell, color: '#666', fontSize: '0.88rem' }}>{c.attributes.COMPANY || '—'}</td>
                        <td style={{ ...cell, color: '#666', fontSize: '0.88rem' }}>
                          {new Date(c.createdAt).toLocaleDateString()}
                        </td>
                        <td style={cell}>
                          <select
                            value={status}
                            onChange={(e) => handleStatusChange(c.email, e.target.value)}
                            style={{ padding: '0.45rem 0.6rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.88rem', cursor: 'pointer', backgroundColor: STATUS_COLORS[status] ?? '#fff' }}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="converted">Converted</option>
                            <option value="declined">Declined</option>
                          </select>
                        </td>
                        <td style={cell}>
                          <a
                            href={`https://app.brevo.com/contacts/show/${encodeURIComponent(c.email)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontSize: '0.82rem', color: '#0f766e', textDecoration: 'none', border: '1px solid #0f766e', padding: '0.25rem 0.6rem', borderRadius: '4px', whiteSpace: 'nowrap' }}
                          >
                            View ↗
                          </a>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div style={{ marginTop: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
          Showing <strong>{filtered.length}</strong> of <strong>{contacts.length}</strong> contacts
        </div>
      </div>
    </div>
  )
}
