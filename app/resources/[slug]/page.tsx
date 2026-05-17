import { Metadata } from "next";
import Link from "next/link";
import { Clock, User, Calendar, ArrowLeft, Share2 } from "lucide-react";

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  initial: string;
  content: string;
}

const blogPosts: { [key: string]: BlogPost } = {
  "ghana-exits-imf-programme": {
    id: 9,
    slug: "ghana-exits-imf-programme",
    title: "Ghana Exits the IMF Programme: A Feather in the Cap of the Current Administration",
    excerpt:
      "After three years of economic reforms, Ghana has successfully exited the IMF Extended Credit Facility programme — a landmark achievement that signals renewed investor confidence and a stronger cedi.",
    category: "Economic News",
    author: "Nerkke Korsah",
    date: "2026-05-17",
    readTime: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1920&q=80",
    initial: "IMF",
    content: `Ghana has done it. After three gruelling years under the International Monetary Fund's Extended Credit Facility (ECF) programme, the country has successfully completed its obligations and formally exited — a milestone that carries enormous significance for the nation's economy, its businesses, and every hardworking Ghanaian entrepreneur.

## A Journey Worth Remembering

Ghana entered the IMF programme in May 2023, a period characterised by a severe fiscal crisis, a sharply depreciating cedi, runaway inflation, and a sovereign debt default that rattled investors across the continent. The programme came with strict conditions: domestic debt restructuring, expenditure discipline, revenue mobilisation reforms, and a commitment to fiscal consolidation that required painful but necessary trade-offs.

The government of President John Mahama, which inherited a fragile economy and a population weary of austerity, navigated these conditions with notable resolve. Key milestones achieved include:

- Successful completion of Ghana's domestic debt exchange programme (DDEP)
- External debt restructuring with bilateral creditors under the G20 Common Framework
- Inflation declining from a peak of over 54% to single-digit projections
- Fiscal deficit narrowing toward the IMF's agreed targets
- A gradual stabilisation of the Ghana cedi against major trading currencies

## What the Exit Means for Ghana

The end of the IMF programme is not merely symbolic. It has concrete, measurable implications for the country and its business community.

### Restored Investor Confidence

Ghana's ability to meet IMF benchmarks sends a clear signal to foreign investors: the country is fiscally responsible and capable of honouring its commitments. This is expected to lower the country's risk premium, making it cheaper for the government — and eventually private businesses — to borrow.

### Cedi Stability

One of the most visible benefits for businesses will be exchange rate stability. A more predictable cedi reduces the cost of imported raw materials, eases currency hedging expenses, and allows business owners to plan with greater confidence.

### Lower Interest Rates on the Horizon

With inflation under control and the IMF seal of approval in place, the Bank of Ghana is better positioned to gradually ease its monetary policy rate. Lower base rates translate directly into cheaper business loans and overdraft facilities — welcome news for SMEs that have been squeezed by borrowing costs exceeding 30% per annum.

### Access to International Capital Markets

Ghana's successful programme exit reopens the door to Eurobond issuance and international capital market access at more favourable rates. This channels investment into infrastructure, energy, and public services — all of which create a better operating environment for businesses.

## What It Means for Businesses Specifically

For business owners and accountants, the macroeconomic improvement translates into several practical opportunities:

1. **Improved cash flow planning** — With a more stable cedi, businesses with foreign currency exposure can forecast costs with greater accuracy
2. **Lower cost of credit** — As the Bank of Ghana responds to improved conditions, lending rates should soften over the next 12–18 months
3. **Stronger consumer spending** — Disinflation restores purchasing power, supporting revenue growth for consumer-facing businesses
4. **Government payment cycles** — Improved fiscal discipline should reduce delays in government payments to contractors and suppliers
5. **Regulatory simplification** — Part of the IMF reform agenda included tax administration improvements at GRA, which should benefit compliant businesses

## The Role of Prudent Financial Management

Ghana's exit from the IMF programme is a reminder that disciplined financial management — whether at the national or business level — pays dividends. The same principles that guided Ghana's recovery apply directly to how small and medium enterprises should manage their own finances:

- Maintain accurate, up-to-date records at all times
- Separate business and personal expenditure
- Plan cash flows at least 90 days ahead
- Meet tax and regulatory obligations consistently — GRA compliance is non-negotiable
- Invest in professional accounting support before a crisis forces it

## Looking Ahead

The exit from the IMF programme marks the end of a chapter, not the finish line. Ghana must now sustain the gains made — growing its tax base, investing in productive sectors, and reducing dependence on commodity exports. For businesses, this period of relative stability is an opportunity to consolidate, invest in systems, and position for the growth that a recovering economy promises.

At TiqBooks, we believe that every Ghanaian business deserves the accounting support it needs to thrive in a stronger economy. Whether it is maintaining GRA compliance, preparing IFRS-compliant financial statements, or managing your payroll accurately — the foundations you build today will determine how much you benefit from Ghana's economic recovery tomorrow.`,
  },
  "starting-a-business-in-ghana-challenges": {
    id: 10,
    slug: "starting-a-business-in-ghana-challenges",
    title: "Why Starting a Business in Ghana Is Challenging — And How TiqBooks Is Changing That",
    excerpt:
      "From GRA registration to SSNIT compliance, the administrative burden on Ghanaian entrepreneurs is real. Here is how TiqBooks is positioning itself to ease that journey for every SME.",
    category: "Business Advisory",
    author: "Nerkke Korsah",
    date: "2026-05-17",
    readTime: "9 min read",
    imageUrl: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1920&q=80",
    initial: "SME",
    content: `Ghana ranks among Africa's most resilient economies, with a young population full of entrepreneurial energy. Yet anyone who has tried to set up a legitimate business here will tell you the same thing: the process is harder than it needs to be. High compliance costs, fragmented regulations, and the scarcity of affordable professional accounting support have long been barriers that keep promising ventures informal or, worse, shut them down entirely.

At TiqBooks, we were built specifically to address this problem. Here is an honest look at the challenges facing Ghanaian entrepreneurs — and what we are doing to help.

## Challenge 1: The Registration Maze

Setting up a company in Ghana requires navigating multiple institutions, each with its own forms, queues, and timelines.

### RGD Registration (Registrar General's Department)
- Name reservation, company incorporation, and certificate of incorporation
- Filing time can stretch from one week to several months depending on the volume and accuracy of submission
- Errors in forms result in rejections and restarts

### GRA (Ghana Revenue Authority)
- Tax Identification Number (TIN) registration for the business and all directors
- VAT registration if turnover exceeds ₵100,000
- Separate registration for PAYE and withholding tax obligations

### SSNIT (Social Security and National Insurance Trust)
- Employer registration is mandatory once you hire staff
- Monthly contribution remittances must be tracked separately from PAYE

### District Assembly
- Operating permits and business operating licences vary by district and business type
- Costs and processing times differ significantly across Greater Accra, Ashanti, and other regions

The average entrepreneur, without professional help, can spend months going back and forth between these institutions — time that should be spent building the business.

## Challenge 2: Compliance Costs Are High

Once registered, maintaining compliance is an ongoing financial burden:

- **PAYE** must be filed and remitted by the 10th of every month
- **VAT returns** are due monthly or quarterly depending on registration
- **SSNIT contributions** are due by the 10th of the following month
- **RGD Annual Returns** must be filed within four months of year-end
- **Corporate Income Tax** returns are due within four months of the financial year-end

Missing any of these deadlines attracts penalties and interest. For a startup that is already cash-tight, a ₵500 penalty for late filing — let alone 12% annual interest on underpaid tax — can be devastating.

Yet traditional accounting firms typically charge between ₵3,000 and ₵15,000 per year for basic compliance support — a price point that many micro and small enterprises simply cannot afford.

## Challenge 3: Access to Professional Accounting Is Limited

Most chartered accounting firms in Ghana are concentrated in Accra and Kumasi, and their pricing reflects the cost structures of serving large corporates. The SME owner in Koforidua, Tamale, or Takoradi who needs help with a VAT return does not have easy, affordable access to the expertise they need.

Meanwhile, informal bookkeepers — though sometimes cheaper — often lack the knowledge of current GRA regulations, IFRS standards, or the nuances of Act 992 company secretarial obligations. The result: businesses accumulate compliance backlogs, attract audits, and pay penalties that could have been avoided.

## Challenge 4: Technology Adoption Remains Low

Many Ghanaian SMEs still manage their finances in physical ledgers or basic spreadsheets. While cloud-based accounting software like QuickBooks and Sage exists, adoption is low because:

- Upfront subscription costs feel significant to early-stage businesses
- Training and onboarding are not readily available
- Software is often not configured for Ghana-specific tax rates, SSNIT, and PAYE tables

The result is that many businesses cannot produce reliable financial statements — which then limits their ability to access bank credit, attract investors, or tender for government contracts.

## How TiqBooks Is Changing This

TiqBooks was founded with a simple thesis: every Ghanaian business deserves professional accounting at a price it can afford. Here is how we are delivering on that promise.

### 1. Affordable, Tiered Pricing

Our services start at ₵1,500 per month — a fraction of what traditional firms charge — and scale with the complexity of your business. You pay for exactly what you need, with no hidden costs.

### 2. Digital-First Delivery

We serve clients across all 16 regions of Ghana remotely, using cloud-based tools. You do not need to be in Accra to get Accra-quality accounting support. Whether you are a boutique owner in Cape Coast or a logistics company in Tema, TiqBooks reaches you.

### 3. Ghana-Specific Expertise

Our team is trained on GRA regulations, SSNIT requirements, RGD obligations, and Ghana-specific accounting standards. We are not adapting a generic African accounting service — we are built specifically for the Ghanaian tax environment, with current knowledge of PAYE thresholds, VAT rules, and corporate compliance deadlines.

### 4. QuickBooks, Sage & Draftworx Integration

We set up and manage your accounting software for you, configured with the correct Ghana tax rates and reporting formats. Your books are always current, and your financial statements are always IFRS-compliant and audit-ready.

### 5. Proactive Compliance Management

TiqBooks does not wait for you to ask. We track your filing deadlines, prepare your returns, and remind you of upcoming obligations before they become penalties. Think of us as your in-house compliance team, at a fraction of the cost.

### 6. A Path to Growth

Beyond compliance, we help you read your numbers — understanding cash flow trends, profitability by product line, and where your business is heading. We prepare the financial statements that banks and investors want to see, helping you access the credit and capital your business deserves.

## The Road Ahead

Ghana's business environment is improving. The GRA's e-filing platform, the Registrar General's digital reforms, and Ghana's improving macroeconomic environment are all moving in the right direction. But for Ghanaian entrepreneurs to fully benefit from these improvements, they need reliable accounting and compliance support that is accessible, affordable, and built for their reality.

That is TiqBooks. We are not just an accounting firm — we are a partner in Ghana's entrepreneurial journey. If you are starting a business, struggling with compliance, or simply want to know what your numbers mean, we are here.

Get in touch today and let us take the financial complexity off your plate — so you can focus on growing your business.`,
  },
  "ghana-tax-updates-2026": {
    id: 1,
    slug: "ghana-tax-updates-2026",
    title: "Ghana Tax Updates for 2026: What SMEs Need to Know",
    excerpt: "Key tax changes and updates for 2026 that affect small and medium enterprises in Ghana.",
    category: "Tax Planning",
    author: "Nerkke Korsah",
    date: "2026-04-28",
    readTime: "8 min read",
    imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=80",
    initial: "TX",
    content: `Ghana's tax landscape continues to evolve in 2026, bringing new requirements and opportunities for SMEs. Here are the key updates you need to know.

## VAT Rate Adjustments

The Ghana Revenue Authority has confirmed VAT rates remain at 15% for standard supplies. However, new exemptions have been introduced for certain agricultural inputs and medical equipment, which could benefit qualifying businesses.

## PAYE Threshold Changes

The PAYE threshold has been adjusted to ₵3,600/month effective 2026. This affects how much tax is withheld from employee salaries. If you're on a payroll system, ensure it's updated to reflect these changes.

## New GRA E-Filing Requirements

All VAT-registered businesses must now file VAT returns electronically through the GRA portal. Manual submissions are no longer accepted. If you haven't registered for GRA e-filing, contact your tax advisor immediately.

## CIT Payment Deadlines

Corporate Income Tax returns remain due within 4 months of year-end, but quarterly estimated tax payments are now required for companies with turnover exceeding ₵1 million.

## Tax Incentive Updates

New investment allowances have been introduced for renewable energy projects and technology startups. Review these incentives if they apply to your business.

## Compliance Tips for 2026

1. Update your accounting software to reflect new PAYE thresholds
2. Register for GRA e-filing if not already done
3. Review new VAT exemptions relevant to your business
4. Implement quarterly tax payment schedules if required
5. Document all investment activities for potential incentive claims

Staying ahead of these changes ensures compliance and can unlock new tax savings opportunities.`,
  },
  "gra-compliance-guide": {
    id: 2,
    slug: "gra-compliance-guide",
    title: "Complete Guide to GRA Compliance for Small Businesses",
    excerpt: "Everything you need to know about Ghana Revenue Authority requirements.",
    category: "Compliance",
    author: "Nerkke Korsah",
    date: "2026-04-21",
    readTime: "10 min read",
    imageUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80",
    initial: "GR",
    content: `Non-compliance with GRA requirements can result in significant penalties and business disruption. Here's a comprehensive guide to staying GRA-compliant.

## Types of Tax Returns

### VAT Returns
- Filed monthly or quarterly depending on registration type
- Due by the 10th of the following month
- Can be filed electronically through GRA portal
- Late filing incurs penalties of 1% of VAT due per month (max 10%)

### CIT (Corporate Income Tax)
- Annual returns due within 4 months of year-end
- Must submit with financial statements
- Late filing: 5% penalty for first month, 10% thereafter

### PIT (Personal Income Tax)
- Sole traders and partners file annually
- Due 4 months after year-end
- Self-employment income must be documented

## Required Documentation

Keep these records for GRA audit purposes:
- Bank statements and reconciliations
- Invoices (sales and purchases)
- Expense receipts
- Payroll records
- VAT returns and calculations
- General ledger

## Common Compliance Mistakes

1. **Missing deadlines** - Set calendar reminders for filing dates
2. **Incomplete documentation** - Keep organized records from day one
3. **Incorrect calculations** - Use accounting software to minimize errors
4. **Not tracking VAT separately** - Maintain clear input/output VAT records
5. **Missing payments** - Ensure payments clear before deadlines

## Audit Preparation

If selected for audit, respond promptly with requested documentation. Common audit triggers include large expense claims, high variance from industry benchmarks, and cash-heavy operations.

## Penalties and Interest

Late filing: 1-10% depending on tax type
Late payment: Interest at 12% per annum
Non-filing: ₵500-₵5,000 depending on business type

## Best Practices

1. Use cloud-based accounting software for real-time tracking
2. File returns early to avoid processing delays
3. Keep digital copies of all documents
4. Conduct quarterly reviews of your tax position
5. Communicate with your tax advisor about business changes`,
  },
  "rgd-annual-returns": {
    id: 3,
    slug: "rgd-annual-returns",
    title: "RGD Annual Returns: Deadlines and Requirements",
    excerpt: "Step-by-step guide to filing annual returns with the Registrar General's Department.",
    category: "Compliance",
    author: "Nerkke Korsah",
    date: "2026-04-14",
    readTime: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1568992688065-536aad8a12f6?auto=format&fit=crop&w=1920&q=80",
    initial: "RG",
    content: `Annual returns are a statutory requirement under the Companies Act 992. Missing deadlines can result in penalties and director sanctions.

## Who Must File?

All registered companies in Ghana, including limited liability companies, public companies, close companies, and foreign companies operating in Ghana.

Sole proprietorships and partnerships are NOT required to file annual returns.

## Filing Deadlines

Annual returns must be filed within 4 months of year-end for companies with 12-month financial years, or within the calendar year for companies with calendar year-end.

Example: If your year-end is December 31, your annual return must be filed by April 30.

## Required Documents

1. Form AR (Annual Return Form)
2. Audited financial statements (if turnover > ₵1M)
3. Directors' report
4. List of members/shareholders
5. List of directors and secretaries

## Filing Process

### Step 1: Prepare Documents
Update director/secretary information and prepare financial statements.

### Step 2: Complete Forms
Form AR is available from the Registrar's office with all required sections filled accurately.

### Step 3: Payment
Filing fees: ₵150-₵500 depending on company type.

### Step 4: Submit
Submit to Registrar General's Department (Accra) or through a registered agent.

## Consequences of Non-Filing

- First offense: ₵500-₵1,000 penalty
- Continued non-filing: ₵100/day penalty
- Director liability: Personal penalties up to ₵5,000
- Possible director disqualification`,
  },
  "sme-financial-best-practices": {
    id: 4,
    slug: "sme-financial-best-practices",
    title: "5 Financial Best Practices for SMEs in Ghana",
    excerpt: "Essential financial management practices for Ghanaian SMEs.",
    category: "Advisory",
    author: "Nerkke Korsah",
    date: "2026-04-07",
    readTime: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1920&q=80",
    initial: "FP",
    content: `SMEs are the backbone of Ghana's economy, but many struggle with financial management. Here are 5 practices that make a real difference.

## 1. Separate Business and Personal Finances

**Why it matters:** Profitability visibility is essential.

**How to do it:**
- Open a dedicated business bank account
- Pay yourself through the account
- Never use business account for personal expenses
- Use accounting software to track both

## 2. Track Cash Flow Weekly

**Why it matters:** Profitability and cash flow are different.

**How to do it:**
- Review cash position every Friday
- Project cash for next 8 weeks
- Identify potential shortfalls early
- Plan payment timing accordingly

## 3. Invoice Promptly and Follow Up

**Why it matters:** Late payments directly impact your cash flow.

**How to do it:**
- Invoice same day service is delivered
- Use clear payment terms (Net 14)
- Send reminders at day 7 and day 14
- Offer early payment discounts

## 4. Review Expenses Monthly

**Why it matters:** Expenses creep up without notice.

**How to do it:**
- Compare month-to-month spending by category
- Ask "why" for variances > 10%
- Identify unused subscriptions
- Negotiate with vendors annually

## 5. Plan Your Year Financially

**Why it matters:** Strategic planning beats reactive management.

**How to do it:**
- Create annual revenue targets by quarter
- Build operating budget
- Identify required investments
- Plan for seasonal variations`,
  },
  "vat-registration-guide": {
    id: 5,
    slug: "vat-registration-guide",
    title: "Understanding VAT Registration in Ghana",
    excerpt: "When to register for VAT and how to calculate VAT returns.",
    category: "Tax Planning",
    author: "Nerkke Korsah",
    date: "2026-03-31",
    readTime: "8 min read",
    imageUrl: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1920&q=80",
    initial: "VA",
    content: `VAT (Value Added Tax) is one of Ghana's most important taxes. Understanding when and how to register ensures compliance.

## What is VAT?

VAT is a consumption tax collected at each stage of the supply chain. Registered businesses charge VAT on sales (output tax), claim VAT on purchases (input tax), and remit the difference to GRA.

Standard VAT rate: 15%

## Who Must Register?

**Mandatory registration required if:**
- Annual turnover > ₵100,000
- Import goods into Ghana
- Make taxable supplies

**Voluntary registration available if:**
- Turnover < ₵100,000 but want to register
- Export-oriented business

## Benefits of VAT Registration

1. **VAT Recovery** - Claim VAT on all business inputs
2. **Export Benefits** - Zero-rate supplies
3. **Business Credibility** - VAT number shows legitimacy
4. **Competitive Advantage** - Can bid on contracts requiring VAT registration

## Registration Process

### Step 1: Gather Documents
- Business registration certificate
- Tax identification number (TIN) application
- 2 years financial statements or projections
- Utility bill
- Director/partner identification

### Step 2: Apply at GRA
Application available at nearest GRA office or online.

### Step 3: Receive VAT Number
Processing time: 5-10 business days.

## VAT Calculation

Output Tax (VAT on sales) = Sales × 15%
Input Tax (VAT on purchases) = Purchases × 15%
VAT Payable = Output Tax - Input Tax`,
  },
  "payroll-management-essentials": {
    id: 6,
    slug: "payroll-management-essentials",
    title: "Payroll Management Essentials for Business Owners",
    excerpt: "Complete guide to payroll compliance in Ghana.",
    category: "Compliance",
    author: "Nerkke Korsah",
    date: "2026-03-24",
    readTime: "9 min read",
    imageUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80",
    initial: "PR",
    content: `Payroll compliance is complex but critical. Get it wrong and you face GRA penalties and SSNIT issues.

## Key Payroll Components

### PAYE (Pay As You Earn)
- Tax withheld from employee salaries
- Rates vary based on income level
- 2026 threshold: ₵3,600/month

### SSNIT (Social Security)
- Employee contribution: 5.5% of basic salary
- Employer contribution: 13.5% of basic salary
- Total: 19% of payroll cost

## PAYE Tax Calculation

**2026 PAYE Rates:**
- First ₵3,600: Tax-free
- ₵3,600 - ₵4,500: 5%
- ₵4,500 - ₵7,500: 10%
- ₵7,500 - ₵15,000: 17.5%
- Above ₵15,000: 25%

## Monthly Payroll Process

### Step 1: Gather Information
Basic salaries, allowances, deductions, attendance records.

### Step 2: Calculate PAYE
Determine taxable income and apply tax brackets.

### Step 3: Calculate SSNIT
Employee: 5.5% of basic, Employer: 13.5% of basic.

### Step 4: Prepare Payslips
Show gross salary, deductions, and net pay.

### Step 5: Remit to Government
PAYE and SSNIT due by 10th of following month.

## Common Payroll Mistakes

1. Incorrect PAYE calculations
2. Late SSNIT payments
3. Missing documentation
4. Using outdated PAYE thresholds
5. Mixing deduction types`,
  },
  "year-end-tax-planning": {
    id: 7,
    slug: "year-end-tax-planning",
    title: "Year-End Tax Planning: Maximize Your Returns",
    excerpt: "Strategic tax planning tactics to minimize your tax bill legally.",
    category: "Tax Planning",
    author: "Nerkke Korsah",
    date: "2026-03-17",
    readTime: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1560472355-536de3962603?auto=format&fit=crop&w=1920&q=80",
    initial: "YE",
    content: `The last quarter of your financial year is the perfect time to strategically reduce your tax liability.

## Timing Strategies

### Accelerate Expenses
If you're going to buy equipment, supplies, or services, do it in December to claim the deduction in the current year.

**Example:** A ₵50,000 equipment purchase in December vs. January saves approximately ₵8,750 in taxes.

### Defer Income
If possible, defer invoicing major clients to January to shift income to next year.

### Stock Write-Offs
Review inventory for obsolete or damaged stock. Write-offs provide deductions.

### Bad Debt Provisions
Identify uncollectible debts and claim provisions for them.

## Deduction Opportunities

### Operating Expenses
- Office supplies
- Professional fees
- Travel and vehicle expenses
- Staff training
- Insurance premiums
- Rental payments
- Utilities

### Capital Allowances
- Equipment and machinery: 20-40% annually
- Motor vehicles: 20% annually
- Buildings: 5% annually

## Q4 Action Timeline

### November
- Review year-to-date performance
- Identify potential tax liability
- Plan final quarter purchases

### December
- Make strategic equipment purchases
- Review deductions with accountant
- Prepare for year-end closing

### January
- File required tax returns
- Claim all deductions
- Begin next year's planning`,
  },
  "quickbooks-vs-sage": {
    id: 8,
    slug: "quickbooks-vs-sage",
    title: "QuickBooks vs Sage: Choosing the Right Accounting System",
    excerpt: "Comprehensive comparison of accounting software for Ghanaian businesses.",
    category: "Software",
    author: "Nerkke Korsah",
    date: "2026-03-10",
    readTime: "8 min read",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80",
    initial: "QB",
    content: `Choosing the right accounting software is critical. QuickBooks and Sage are the most popular in Ghana.

## QuickBooks Overview

QuickBooks is Intuit's accounting solution, popular globally and in Ghana.

**Best for:** Small to mid-size businesses, startups

**Ghana-specific features:**
- GHS ₵ currency support
- SSNIT integration support
- GRA e-filing compatible
- Mobile app for receipts

**Pricing:**
- Starter: $10-15/month
- Plus: $25-40/month
- Advanced: $80-100/month

## Sage Overview

Sage is a comprehensive accounting platform trusted by many Ghanaian businesses.

**Best for:** Small to large businesses

**Ghana-specific features:**
- Multi-currency including GHS
- VAT automation
- Payroll integration
- Extensive reporting

**Pricing:**
- Sage 50: One-time license ₵2,000-5,000
- Sage Cloud: ₵200-500/month

## Key Differences

| Feature | QuickBooks | Sage |
|---------|-----------|------|
| Cloud-based | Yes | Yes |
| Multi-currency | Yes | Yes |
| Invoicing | Excellent | Excellent |
| Payroll | Basic | Advanced |
| Reporting | Good | Excellent |
| Learning curve | Easy | Moderate |
| Support | Good | Excellent |

## Recommendations

### Startups: QuickBooks Online
- Simple interface, low cost, good mobile access

### Small Businesses: QuickBooks Plus or Sage 50
- QuickBooks for simplicity, Sage for payroll features

### Growing Businesses: Sage Cloud or QB Advanced
- Both handle complexity well

## Final Decision

Your choice depends on business complexity, budget, growth plans, and support preferences.`,
  },
};

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts[params.slug];
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }
  return {
    title: `${post.title} | Tiqbooks`,
    description: post.excerpt,
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];

  if (!post) {
    return (
      <main className="pt-16">
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold text-navy-900 mb-4">Post Not Found</h1>
            <p className="text-gray-600 mb-8">The article you're looking for doesn't exist.</p>
            <Link href="/resources" className="text-navy-900 font-semibold hover:underline">
              ← Back to Resources
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="relative h-80 md:h-96 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${post.imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,35,15,0.75)" }} />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-4">
              <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {post.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-white/80">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Link */}
          <Link href="/resources" className="inline-flex items-center text-navy-900 font-semibold hover:text-green-600 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Resources
          </Link>

          {/* Article Content */}
          <article className="prose prose-navy max-w-none">
            {post.content.split("\n\n").map((paragraph, idx) => {
              if (paragraph.startsWith("##")) {
                return (
                  <h2 key={idx} className="text-2xl font-bold text-navy-900 mt-8 mb-4">
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }
              if (paragraph.startsWith("###")) {
                return (
                  <h3 key={idx} className="text-xl font-bold text-navy-900 mt-6 mb-3">
                    {paragraph.replace("### ", "")}
                  </h3>
                );
              }
              if (paragraph.startsWith("|")) {
                return (
                  <div key={idx} className="overflow-x-auto my-4">
                    <table className="w-full border-collapse border border-gray-300">
                      <tbody>
                        {paragraph.split("\n").map((row, i) => (
                          <tr key={i}>
                            {row.split("|").filter(Boolean).map((cell, j) => (
                              <td key={j} className="border border-gray-300 px-4 py-2 text-sm">
                                {cell.trim()}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              if (paragraph.startsWith("- ")) {
                return (
                  <ul key={idx} className="list-disc list-inside space-y-2 my-4 text-gray-700">
                    {paragraph.split("\n").map((item, i) => (
                      <li key={i}>{item.replace("- ", "")}</li>
                    ))}
                  </ul>
                );
              }
              if (paragraph.startsWith("```")) {
                return (
                  <pre key={idx} className="bg-gray-100 p-4 rounded-lg overflow-x-auto my-4">
                    <code className="text-sm">{paragraph.replace(/```/g, "")}</code>
                  </pre>
                );
              }
              return (
                <p key={idx} className="text-gray-700 leading-relaxed my-4">
                  {paragraph}
                </p>
              );
            })}
          </article>

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Share this article:</p>
              </div>
              <button className="inline-flex items-center space-x-2 text-navy-900 hover:text-green-600">
                <Share2 className="w-4 h-4" />
                <span className="text-sm font-semibold">Share</span>
              </button>
            </div>
          </div>

          {/* Author Bio */}
          <div className="mt-12 bg-gray-50 p-6 rounded-lg">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-green-600 rounded-full flex-shrink-0" />
              <div>
                <h3 className="font-bold text-navy-900">{post.author}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Chartered Accountant and tax expert with over 10 years of experience helping Ghanaian businesses
                  with accounting, tax compliance, and financial management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-8">More Articles</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(blogPosts)
              .filter(([slug]) => slug !== params.slug)
              .slice(0, 2)
              .map(([slug, relatedPost]) => (
                <Link key={slug} href={`/resources/${slug}`}>
                  <article className="bg-white p-6 rounded-lg hover:shadow-md transition-shadow cursor-pointer h-full">
                    <span className="text-xs font-semibold text-green-600">{relatedPost.category}</span>
                    <h3 className="text-lg font-bold text-navy-900 mt-2 mb-2 line-clamp-2 hover:text-green-600">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{relatedPost.excerpt}</p>
                    <div className="mt-4 text-xs text-gray-500">{relatedPost.readTime}</div>
                  </article>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
