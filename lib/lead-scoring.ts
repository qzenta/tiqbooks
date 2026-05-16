import { type Lead } from '@/app/actions/leads'

export interface LeadScore {
  score: number
  segment: 'premium' | 'standard' | 'basic'
  breakdown: {
    formTypeScore: number
    timeScore: number
    budgetScore: number
  }
}

export function scoreLeads(lead: Lead): LeadScore {
  let score = 0
  const breakdown = {
    formTypeScore: 0,
    timeScore: 0,
    budgetScore: 0,
  }

  // 1. Form Type Score (0-50 points)
  if (lead.form_type === 'quote') {
    breakdown.formTypeScore = 50
    score += 50

    // Bonus: Extract budget from message if available
    if (lead.message?.includes('GHS 10000') || lead.message?.includes('GHS 5000-10000')) {
      breakdown.budgetScore = 10
      score += 10
    } else if (lead.message?.includes('GHS 5000+') || lead.message?.includes('GHS 10000+')) {
      breakdown.budgetScore = 20
      score += 20
    }
  } else if (lead.form_type === 'contact') {
    breakdown.formTypeScore = 20
    score += 20
  } else if (lead.form_type === 'newsletter') {
    breakdown.formTypeScore = 5
    score += 5
  }

  // 2. Time Since Signup Score (0-30 points)
  const daysSinceSignup = Math.floor(
    (new Date().getTime() - new Date(lead.created_at).getTime()) / (1000 * 60 * 60 * 24)
  )

  if (daysSinceSignup <= 7) {
    breakdown.timeScore = 30 // Fresh lead
    score += 30
  } else if (daysSinceSignup <= 30) {
    breakdown.timeScore = 20 // Warm lead
    score += 20
  } else if (daysSinceSignup <= 90) {
    breakdown.timeScore = 10 // Cooling lead
    score += 10
  } else {
    breakdown.timeScore = 0 // Cold lead
  }

  // Determine segment
  let segment: 'premium' | 'standard' | 'basic' = 'basic'
  if (score >= 60) {
    segment = 'premium'
  } else if (score >= 30) {
    segment = 'standard'
  }

  return {
    score,
    segment,
    breakdown,
  }
}

export function getSegmentTip(
  segment: 'premium' | 'standard' | 'basic',
  servicesInterested: string[] = []
): string {
  const premiumTips = [
    'Premium businesses prioritize strategic tax planning. Consider scheduling a quarterly review to optimize your tax position and identify savings opportunities year-round.',
    'Smart bookkeeping is the foundation of growth. Implement real-time financial tracking to make faster, data-driven business decisions.',
    'Payroll compliance is critical for your business. Automate calculations to reduce errors and ensure every employee is paid correctly.',
    'Financial reporting drives investor confidence. Monthly reports help you identify trends and plan for scalability.',
  ]

  const standardTips = [
    'Stay compliant with GRA requirements. Regular audits of your bookkeeping prevent costly penalties and keep your business on track.',
    'Understanding your cash flow is essential. Review your finances monthly to catch issues early.',
    'Proper documentation protects your business. Keep organized records for the past 6 years minimum.',
    'Annual filing deadlines matter. Mark your calendar for RGD and tax filing dates to avoid late penalties.',
  ]

  const basicTips = [
    'Good bookkeeping habits start with daily entries. Record transactions immediately to avoid missing details later.',
    'Invoicing promptly improves cash flow. Always send invoices the same day you provide services.',
    'Keep receipts organized. A simple filing system saves hours during tax season.',
    'Tax season planning begins months early. Start gathering documents in September for a smoother filing process.',
  ]

  const serviceSpecificTips: { [key: string]: string } = {
    bookkeeping:
      'Reconcile your accounts monthly. This simple habit catches errors and makes year-end audits painless.',
    'financial-reporting':
      'Monthly financial statements tell your business story. Use them to make smarter decisions.',
    'tax-compliance':
      'Ghana tax deadlines come fast. Create a master calendar with all GRA, RGD, and PAYE dates.',
    'payroll-management':
      'PAYE calculations must be accurate. Use software to minimize errors and protect your employees.',
    'company-secretarial':
      'Annual filings keep your business registered and legitimate. Never miss a deadline.',
    advisory: 'Strategic planning separates growing businesses from struggling ones. Get professional guidance.',
  }

  // Check for service-specific tips first
  for (const service of servicesInterested) {
    if (serviceSpecificTips[service]) {
      return serviceSpecificTips[service]
    }
  }

  // Fall back to segment tips
  if (segment === 'premium') {
    return premiumTips[Math.floor(Math.random() * premiumTips.length)]
  } else if (segment === 'standard') {
    return standardTips[Math.floor(Math.random() * standardTips.length)]
  } else {
    return basicTips[Math.floor(Math.random() * basicTips.length)]
  }
}
