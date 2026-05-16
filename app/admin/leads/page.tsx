'use client'

import { useEffect, useState } from 'react'
import { getLeads, updateLeadStatus, type Lead } from '@/app/actions/leads'

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState({
    status: '',
    form_type: '',
  })

  useEffect(() => {
    loadLeads()
  }, [filters])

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
      // Update local state
      setLeads(leads.map(lead =>
        lead.id === id ? { ...lead, status: newStatus as any } : lead
      ))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status')
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '2rem', color: '#1a1a1a' }}>Lead Management</h1>

        {/* Filters */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                Filter by Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                }}
              >
                <option value="">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="converted">Converted</option>
                <option value="declined">Declined</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>
                Filter by Type
              </label>
              <select
                value={filters.form_type}
                onChange={(e) => setFilters({ ...filters, form_type: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                }}
              >
                <option value="">All Types</option>
                <option value="contact">Contact Form</option>
                <option value="quote">Quote Request</option>
                <option value="newsletter">Newsletter</option>
              </select>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{ backgroundColor: '#ffebee', color: '#c62828', padding: '1rem', borderRadius: '4px', marginBottom: '2rem' }}>
            {error}
          </div>
        )}

        {/* Leads Table */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>Loading leads...</div>
        ) : leads.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>No leads found</div>
        ) : (
          <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#333' }}>Name</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#333' }}>Email</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#333' }}>Type</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#333' }}>Date</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#333' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '1rem', color: '#333' }}>{lead.name}</td>
                      <td style={{ padding: '1rem', color: '#666', fontSize: '0.9rem' }}>{lead.email}</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          display: 'inline-block',
                          padding: '0.25rem 0.75rem',
                          backgroundColor: lead.form_type === 'quote' ? '#fff3cd' : lead.form_type === 'newsletter' ? '#d1ecf1' : '#e8f5e9',
                          color: lead.form_type === 'quote' ? '#856404' : lead.form_type === 'newsletter' ? '#0c5460' : '#155724',
                          borderRadius: '4px',
                          fontSize: '0.85rem',
                          fontWeight: '500',
                        }}>
                          {lead.form_type}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', color: '#666', fontSize: '0.9rem' }}>
                        {new Date(lead.created_at).toLocaleDateString()} {new Date(lead.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                          style={{
                            padding: '0.5rem',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            backgroundColor: lead.status === 'new' ? '#fff3cd' : lead.status === 'contacted' ? '#d1ecf1' : lead.status === 'converted' ? '#d4edda' : '#f8d7da',
                          }}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="converted">Converted</option>
                          <option value="declined">Declined</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div style={{ marginTop: '2rem', color: '#666', fontSize: '0.9rem' }}>
          Total leads: {leads.length}
        </div>
      </div>
    </div>
  )
}
