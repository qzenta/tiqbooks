'use server'

import { sendEmail, leadMagnetDownloadTemplate } from '@/lib/email'
import { syncContactToBrevo, BREVO_LISTS } from '@/lib/brevo-contacts'

const MAGNETS: Record<string, { title: string; fileUrl?: string; fileType: string }> = {
  'ghana-tax-compliance-checklist-pdf':  { title: 'Ghana Tax Compliance Checklist', fileType: 'pdf' },
  'ghana-tax-compliance-checklist-excel':{ title: 'Ghana Tax Compliance Checklist', fileType: 'excel' },
  'bookkeeping-setup-guide-pdf':         { title: 'Bookkeeping Setup Template', fileType: 'pdf' },
  'bookkeeping-setup-template-excel':    { title: 'Bookkeeping Setup Template', fileType: 'excel' },
  'payroll-guide-pdf':                   { title: 'Payroll Calculator Guide', fileType: 'pdf' },
  'payroll-calculator-excel':            { title: 'Payroll Calculator', fileType: 'excel' },
  'vat-registration-workbook-pdf':       { title: 'VAT Registration Workbook', fileType: 'pdf' },
  'vat-workbook-excel':                  { title: 'VAT Registration Workbook', fileType: 'excel' },
  'year-end-tax-planning-pdf':           { title: 'Year-End Planning Guide', fileType: 'pdf' },
  'year-end-planning-excel':             { title: 'Year-End Planning Guide', fileType: 'excel' },
}

export interface DownloadRequestData {
  email: string
  name?: string
  magnetSlug: string
}

export async function requestLeadMagnetDownload(data: DownloadRequestData) {
  try {
    if (!data.email || !data.magnetSlug) {
      return { success: false, error: 'Email and resource are required' }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return { success: false, error: 'Please enter a valid email address' }
    }

    const magnet = MAGNETS[data.magnetSlug]
    if (!magnet) {
      return { success: false, error: 'Resource not found' }
    }

    const subscriberName = data.name || data.email.split('@')[0]

    // Send download email
    const emailResult = await sendEmail({
      to: data.email,
      subject: `Your ${magnet.title} is Ready to Download`,
      html: leadMagnetDownloadTemplate(
        subscriberName,
        magnet.title,
        magnet.fileType === 'pdf' ? magnet.fileUrl : undefined,
        magnet.fileType === 'excel' ? magnet.fileUrl : undefined
      ),
    })

    if (!emailResult.success) {
      return { success: false, error: 'Failed to send download link. Please try again.' }
    }

    // Sync to Brevo
    await syncContactToBrevo(
      subscriberName,
      data.email,
      { FORM_TYPE: 'lead-magnet' },
      [BREVO_LISTS.MAGNETS()]
    )

    return {
      success: true,
      message: `Check your email at ${data.email} for download links to ${magnet.title}`,
    }
  } catch (error) {
    console.error('Lead magnet download error:', error)
    return { success: false, error: 'An unexpected error occurred. Please try again.' }
  }
}
