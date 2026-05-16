'use client'

import { useState, useEffect } from 'react'
import { requestLeadMagnetDownload } from '@/app/actions/download-lead-magnet'
import {
  getAllCourses,
  getCoursesByCategory,
  enrollInCourse,
  type EmailCourse,
} from '@/app/actions/email-courses'
import { FileDown, Check, AlertCircle, X } from 'lucide-react'

const resources = [
  {
    id: 1,
    title: 'Tax Compliance Checklist',
    slug: 'ghana-tax-compliance-checklist-pdf',
    description: 'Complete monthly, quarterly, and annual tax compliance checklist for Ghana SMEs.',
    benefits: [
      'Never miss a GRA deadline',
      'Track all compliance requirements',
      'Monthly, quarterly & annual tasks',
    ],
    formats: ['PDF', 'Excel'],
  },
  {
    id: 2,
    title: 'Bookkeeping Setup Template',
    slug: 'bookkeeping-setup-guide-pdf',
    description: 'Step-by-step guide to setting up proper bookkeeping records for your Ghana business.',
    benefits: [
      'Chart of accounts template',
      'Account reconciliation process',
      'Transaction recording guide',
    ],
    formats: ['PDF', 'Excel'],
  },
  {
    id: 3,
    title: 'Payroll Calculator',
    slug: 'payroll-guide-pdf',
    description: 'Automated payroll calculator for accurate PAYE, SSNIT, and net salary calculations.',
    benefits: [
      'PAYE calculations (current rates)',
      'SSNIT contribution tracking',
      'Payroll register template',
    ],
    formats: ['PDF', 'Excel'],
  },
  {
    id: 4,
    title: 'VAT Workbook',
    slug: 'vat-registration-workbook-pdf',
    description: 'Complete VAT management workbook including registration checklist and VAT return template.',
    benefits: [
      'VAT registration checklist',
      'VAT return calculations',
      'VAT liability tracking',
    ],
    formats: ['PDF', 'Excel'],
  },
  {
    id: 5,
    title: 'Year-End Planning Guide',
    slug: 'year-end-tax-planning-pdf',
    description: 'Strategic tax planning guide for Q4 to minimize tax liability and prepare for next year.',
    benefits: [
      'Tax deduction checklist',
      'Timing strategy planning',
      'Financial review template',
    ],
    formats: ['PDF', 'Excel'],
  },
]

export default function LeadMagnetsPage() {
  const [showModal, setShowModal] = useState(false)
  const [selectedMagnet, setSelectedMagnet] = useState<(typeof resources)[0] | null>(null)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  // Courses modal state
  const [showCoursesModal, setShowCoursesModal] = useState(false)
  const [availableCourses, setAvailableCourses] = useState<EmailCourse[]>([])
  const [loadingCourses, setLoadingCourses] = useState(false)
  const [enrolledCourse, setEnrolledCourse] = useState<string | null>(null)
  const [enrollmentLoading, setEnrollmentLoading] = useState(false)
  const [leadId, setLeadId] = useState<number | null>(null)

  const handleDownloadClick = (resource: (typeof resources)[0]) => {
    setSelectedMagnet(resource)
    setShowModal(true)
    setSubmitted(false)
    setError(null)
    setSuccessMessage(null)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEmail('')
    setName('')
    setSubmitted(false)
    setError(null)
    setSuccessMessage(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    if (!selectedMagnet) {
      setError('No resource selected')
      setLoading(false)
      return
    }

    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address')
      setLoading(false)
      return
    }

    try {
      const result = await requestLeadMagnetDownload({
        email: email.trim(),
        name: name.trim() || undefined,
        magnetSlug: selectedMagnet.slug,
      })

      if (!result.success) {
        setError(result.error || 'Failed to process download')
        return
      }

      setSuccessMessage(
        `Perfect! Check your email at ${email} for your download links.`
      )
      setSubmitted(true)

      // Set lead ID for courses enrollment
      if (result.leadId) {
        setLeadId(result.leadId)
      }

      // After 2 seconds, close this modal and show courses modal
      setTimeout(() => {
        handleCloseModal()
        loadRelatedCourses(selectedMagnet.slug)
      }, 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const loadRelatedCourses = async (magnetSlug: string) => {
    setLoadingCourses(true)
    try {
      // Map magnet slug to course category
      const categoryMap: { [key: string]: string } = {
        'ghana-tax-compliance-checklist-pdf': 'tax',
        'bookkeeping-setup-guide-pdf': 'bookkeeping',
        'payroll-guide-pdf': 'payroll',
        'vat-registration-workbook-pdf': 'vat',
        'year-end-tax-planning-pdf': 'year-end',
      }

      const category = categoryMap[magnetSlug]

      if (category) {
        const result = await getCoursesByCategory(category)
        if (result.success && result.courses) {
          setAvailableCourses(result.courses)
        }
      }

      setShowCoursesModal(true)
    } catch (err) {
      console.error('Failed to load courses:', err)
    } finally {
      setLoadingCourses(false)
    }
  }

  const handleEnrollCourse = async (courseId: string) => {
    if (!leadId) {
      return
    }

    setEnrollmentLoading(true)
    try {
      const result = await enrollInCourse(leadId, courseId)

      if (result.success) {
        setEnrolledCourse(courseId)
        setTimeout(() => {
          handleCloseCoursesModal()
        }, 1500)
      }
    } catch (err) {
      console.error('Failed to enroll:', err)
    } finally {
      setEnrollmentLoading(false)
    }
  }

  const handleCloseCoursesModal = () => {
    setShowCoursesModal(false)
    setAvailableCourses([])
    setEnrolledCourse(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Free Accounting Resources for Ghana</h1>
          <p className="text-xl text-teal-100">
            Download professionally designed templates, guides, and calculators to streamline your
            business accounting. No credit card required.
          </p>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="bg-white rounded-lg border border-slate-200 hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <FileDown className="text-teal-600" size={24} />
                  <div className="flex gap-2">
                    {resource.formats.map((format) => (
                      <span
                        key={format}
                        className="text-xs font-semibold bg-teal-100 text-teal-700 px-2 py-1 rounded"
                      >
                        {format}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">{resource.title}</h3>
                <p className="text-slate-600 text-sm mb-4">{resource.description}</p>

                <div className="space-y-2 mb-6">
                  {resource.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check size={16} className="text-teal-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-slate-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleDownloadClick(resource)}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded transition-colors"
                >
                  Download Free
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-teal-50 py-12 px-4 mt-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Get More Accounting Insights</h2>
          <p className="text-slate-700 mb-6">
            Subscribe to our weekly newsletter for tax tips, compliance updates, and financial best
            practices tailored to Ghana SMEs.
          </p>
          <div className="bg-white rounded-lg p-6 border border-teal-200">
            <p className="text-sm text-slate-600">
              ✓ Weekly tax updates • ✓ Compliance reminders • ✓ Expert tips • ✓ No spam, unsubscribe
              anytime
            </p>
          </div>
        </div>
      </div>

      {/* Email Capture Modal */}
      {showModal && selectedMagnet && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Get "{selectedMagnet.title}"
            </h2>
            <p className="text-slate-600 mb-6">
              Enter your email to receive download links for both PDF and Excel versions.
            </p>

            {submitted && successMessage ? (
              <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 flex items-start gap-3">
                <Check className="text-teal-600 flex-shrink-0 mt-0.5" size={20} />
                <p className="text-teal-800 text-sm">{successMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Your Name (optional)
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    disabled={loading}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 disabled:bg-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    disabled={loading}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 disabled:bg-slate-100"
                  />
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                    <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={18} />
                    <p className="text-red-800 text-sm">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || !email}
                  className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white font-semibold py-2 px-4 rounded transition-colors"
                >
                  {loading ? 'Processing...' : 'Send Download Links'}
                </button>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={loading}
                  className="w-full text-slate-600 hover:text-slate-900 font-medium py-2 px-4 disabled:text-slate-300"
                >
                  Cancel
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Courses Enrollment Modal */}
      {showCoursesModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                Take the Next Step
              </h2>
              <button
                onClick={handleCloseCoursesModal}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={24} />
              </button>
            </div>

            {enrolledCourse ? (
              <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 flex items-start gap-3 text-center">
                <Check className="text-teal-600 flex-shrink-0 mt-0.5 mx-auto" size={20} />
                <div className="w-full">
                  <p className="text-teal-800 font-semibold">Enrolled!</p>
                  <p className="text-teal-700 text-sm mt-1">
                    Check your email for the first lesson tomorrow morning at 9 AM.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <p className="text-slate-600 mb-6">
                  Based on the resource you just downloaded, here are relevant free email courses
                  to deepen your knowledge:
                </p>

                {loadingCourses ? (
                  <div className="text-center py-8">
                    <p className="text-slate-600">Loading courses...</p>
                  </div>
                ) : availableCourses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {availableCourses.map((course) => (
                      <div
                        key={course.id}
                        className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <h3 className="font-bold text-slate-900 mb-2">{course.title}</h3>
                        <p className="text-sm text-slate-600 mb-4">{course.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-slate-500">
                            {course.email_count} emails, 1 per day
                          </span>
                          <button
                            onClick={() => handleEnrollCourse(course.id)}
                            disabled={enrollmentLoading}
                            className="bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white text-sm font-semibold py-1 px-3 rounded transition-colors"
                          >
                            {enrollmentLoading ? 'Enrolling...' : 'Enroll Free'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-lg p-6 text-center mb-6">
                    <p className="text-slate-600">No courses available for this resource yet.</p>
                  </div>
                )}

                <button
                  onClick={handleCloseCoursesModal}
                  className="w-full text-slate-600 hover:text-slate-900 font-medium py-2 px-4 border border-slate-300 rounded transition-colors"
                >
                  Maybe Later
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
