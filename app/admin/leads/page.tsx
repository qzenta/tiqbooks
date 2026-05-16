'use client'

import { useEffect, useState } from 'react'
import { getLeads, updateLeadStatus, type Lead } from '@/app/actions/leads'

const TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  quote:        { bg: '#fff3cd', color: '#856404' },
  newsletter:   { bg: '#d1ecf1', color: '#0c5460' },
  'lead-magnet':{ bg: '#e8d5f5', color: '#5b21b6' },
  contact:      { bg: '#e8f5e9', color: '#155724' },
}

const STATUS_COLORS: Record<string, string> = {
  new:       '#fff3cd',
  contacted: '#d1ecf1',
  converted: '#d4edda',
  declined:  '#f8d7da',
}

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState({ status: '', form_type: '' })

  useEffect(() => { loadLeads() }, [filters])

  async function loadLeads() {
    setLoading(true)
    setError(null)
    try {
      const data = await getLeads({
        status: filters.status || undefined,
        form_type: filters.form_type || undefined,
      })
      setLeads(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load leads')
    } finally {
      setLoading(false)
    }
  }

  async function handleStatusChange(id: number, newStatus: string) {
    try {
      await updateLeadStatus(id, newStatus)
      setLeads(leads.map(lead => lead.id === id ? { ...lead, status: newStatus as Lead['status'] } : lead))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status')
    }
  }

  const cell: React.CSSProperties = { padding: '0.85rem 1rem', verticalAlign: 'middle' }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '2rem' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '2rem', color: '#1a1a1a' }}>Lead Management</h1>

        {/* Filters */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {[
              { label: 'Filter by Status', key: 'status', options: [['', 'All Statuses'], ['new', 'New'], ['contacted', 'Contacted'], ['converted', 'Converted'], ['declined', 'Declined']] },
              { label: 'Filter by Type',   key: 'form_type', options: [['', 'All Types'], ['contact', 'Contact Form'], ['quote', 'Quote Request'], ['newsletter', 'Newsletter'], ['lead-magnet', 'Lead Magnet']] },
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
            {error}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>Loading leads…</div>
        ) : leads.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>No leads found</div>
        ) : (
          <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
                    {['Name', 'Email', 'Type', 'Magnets', 'Date', 'Status', 'Brevo'].map((h) => (
                      <th key={h} style={{ ...cell, fontWeight: '600', color: '#333', textAlign: 'left' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => {
                    const typeColor = TYPE_COLORS[lead.form_type] ?? { bg: '#f3f4f6', color: '#374151' }
                    return (
                      <tr key={lead.id} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ ...cell, color: '#333', fontWeight: '500' }}>{lead.name}</td>
                        <td style={{ ...cell, color: '#666', fontSize: '0.9rem' }}>{lead.email}</td>
                        <td style={cell}>
                          <span style={{ display: 'inline-block', padding: '0.2rem 0.65rem', backgroundColor: typeColor.bg, color: typeColor.color, borderRadius: '4px', fontSize: '0.82rem', fontWeight: '500' }}>
                            {lead.form_type}
                          </span>
                        </td>
                        <td style={{ ...cell, color: '#555', fontSize: '0.9rem', textAlign: 'center' }}>
                          {(lead as any).lead_magnet_count > 0
                            ? <span title="Downloads">{(lead as any).lead_magnet_count} 📥</span>
                            : <span style={{ color: '#bbb' }}>—</span>}
                        </td>
                        <td style={{ ...cell, color: '#666', fontSize: '0.88rem' }}>
                          {new Date(lead.created_at).toLocaleDateString()}{' '}
                          <span style={{ color: '#999' }}>{new Date(lead.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </td>
                        <td style={cell}>
                          <select
                            value={lead.status}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                            style={{ padding: '0.45rem 0.6rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.88rem', cursor: 'pointer', backgroundColor: STATUS_COLORS[lead.status] ?? '#fff' }}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="converted">Converted</option>
                            <option value="declined">Declined</option>
                          </select>
                        </td>
                        <td style={cell}>
                          <a
                            href={`https://app.brevo.com/contacts/show/${encodeURIComponent(lead.email)}`}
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

        <div style={{ marginTop: '1.5rem', color: '#666', fontSize: '0.9rem', display: 'flex', gap: '1.5rem' }}>
          <span>Total leads: <strong>{leads.length}</strong></span>
          <span style={{ color: '#999' }}>Course enrollments visible in Brevo dashboard</span>
        </div>
      </div>
    </div>
  )
}
