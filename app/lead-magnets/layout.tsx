import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free Accounting Resources | Tiqbooks',
  description:
    'Download free templates, guides, and calculators for Ghana SME accounting. Tax compliance checklists, payroll calculators, bookkeeping templates, and more.',
  keywords:
    'accounting resources, Ghana SME, tax templates, bookkeeping, payroll calculator, VAT guide',
}

export default function LeadMagnetsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
