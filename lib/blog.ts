// Blog post data (same as in resources page)
export const blogPosts = [
  {
    id: 1,
    slug: "ghana-tax-updates-2026",
    title: "Ghana Tax Updates for 2026: What SMEs Need to Know",
    excerpt:
      "Key tax changes and updates for 2026 that affect small and medium enterprises in Ghana. Stay informed on GRA requirements, VAT adjustments, and new compliance deadlines.",
    category: "Tax Planning",
    author: "Nerkke Korsah",
    date: "2026-04-28",
    readTime: "8 min read",
    services: ["tax-compliance", "advisory"],
  },
  {
    id: 2,
    slug: "gra-compliance-guide",
    title: "Complete Guide to GRA Compliance for Small Businesses",
    excerpt:
      "Everything you need to know about Ghana Revenue Authority requirements, filing deadlines, penalties, and best practices for maintaining perfect compliance.",
    category: "Compliance",
    author: "Nerkke Korsah",
    date: "2026-04-21",
    readTime: "10 min read",
    services: ["tax-compliance", "company-secretarial"],
  },
  {
    id: 3,
    slug: "rgd-annual-returns",
    title: "RGD Annual Returns: Deadlines and Requirements",
    excerpt:
      "Step-by-step guide to filing annual returns with the Registrar General's Department. Understand deadlines, required documents, filing fees, and consequences of non-compliance.",
    category: "Compliance",
    author: "Nerkke Korsah",
    date: "2026-04-14",
    readTime: "7 min read",
    services: ["company-secretarial", "tax-compliance"],
  },
  {
    id: 4,
    slug: "sme-financial-best-practices",
    title: "5 Financial Best Practices for SMEs in Ghana",
    excerpt:
      "Essential financial management practices that help Ghanaian SMEs avoid cash crises, improve profitability, and position for growth.",
    category: "Advisory",
    author: "Nerkke Korsah",
    date: "2026-04-07",
    readTime: "6 min read",
    services: ["bookkeeping", "financial-reporting", "advisory"],
  },
  {
    id: 5,
    slug: "vat-registration-guide",
    title: "Understanding VAT Registration in Ghana",
    excerpt:
      "When to register for VAT, the registration process, VAT obligations, and how to calculate and file VAT returns accurately.",
    category: "Tax Planning",
    author: "Nerkke Korsah",
    date: "2026-03-31",
    readTime: "8 min read",
    services: ["tax-compliance", "bookkeeping"],
  },
  {
    id: 6,
    slug: "payroll-management-essentials",
    title: "Payroll Management Essentials for Business Owners",
    excerpt:
      "Complete guide to payroll compliance in Ghana: calculating PAYE, SSNIT contributions, maintaining records, and avoiding costly mistakes.",
    category: "Compliance",
    author: "Nerkke Korsah",
    date: "2026-03-24",
    readTime: "9 min read",
    services: ["payroll-management", "tax-compliance"],
  },
  {
    id: 7,
    slug: "year-end-tax-planning",
    title: "Year-End Tax Planning: Maximize Your Returns",
    excerpt:
      "Strategic tax planning tactics for Q4 to minimize your tax bill legally. Learn about deductions, timing strategies, and planning for next year.",
    category: "Tax Planning",
    author: "Nerkke Korsah",
    date: "2026-03-17",
    readTime: "7 min read",
    services: ["tax-compliance", "advisory"],
  },
  {
    id: 8,
    slug: "quickbooks-vs-sage",
    title: "QuickBooks vs Sage: Choosing the Right Accounting System",
    excerpt:
      "Comprehensive comparison of popular accounting software used by Ghanaian businesses. Features, pricing, and recommendations based on business size.",
    category: "Software",
    author: "Nerkke Korsah",
    date: "2026-03-10",
    readTime: "6 min read",
    services: ["bookkeeping", "financial-reporting"],
  },
]

export function getRelevantBlogPosts(
  servicesInterested: string[] = [],
  limit: number = 3
) {
  if (servicesInterested.length === 0) {
    // If no service preference, return 3 most recent
    return blogPosts.slice(0, limit)
  }

  // Score posts by service relevance
  const scoredPosts = blogPosts.map((post) => {
    const relevanceScore = post.services.filter((s) => servicesInterested.includes(s)).length
    return { ...post, relevanceScore }
  })

  // Sort by relevance, then by date
  return scoredPosts
    .filter((p) => p.relevanceScore > 0)
    .sort((a, b) => {
      if (b.relevanceScore !== a.relevanceScore) {
        return b.relevanceScore - a.relevanceScore
      }
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
    .slice(0, limit)
    .map(({ relevanceScore, ...post }) => post)
}

export function getFeaturedBlogPosts(limit: number = 3) {
  // Return 3 most recent posts
  return blogPosts.slice(0, limit)
}
