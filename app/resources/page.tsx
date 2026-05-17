"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Clock, User, ArrowRight, Search, X } from "lucide-react";

const blogPosts = [
  {
    id: 9,
    slug: "ghana-exits-imf-programme",
    title: "Ghana Exits the IMF Programme: A Feather in the Cap of the Current Administration",
    excerpt:
      "After three years of economic reforms, Ghana has successfully exited the IMF Extended Credit Facility programme — a landmark achievement that signals renewed investor confidence and a stronger cedi.",
    category: "Economic News",
    author: "Nerkke Korsah",
    date: "2026-05-17",
    readTime: "7 min read",
    bg: "linear-gradient(135deg, #006B3F 0%, #003d22 50%, #FCD116 100%)",
    initial: "IMF",
  },
  {
    id: 10,
    slug: "starting-a-business-in-ghana-challenges",
    title: "Why Starting a Business in Ghana Is Challenging — And How TiqBooks Is Changing That",
    excerpt:
      "From GRA registration to SSNIT compliance, the administrative burden on Ghanaian entrepreneurs is real. Here is how TiqBooks is positioning itself to ease that journey for every SME.",
    category: "Business Advisory",
    author: "Nerkke Korsah",
    date: "2026-05-17",
    readTime: "9 min read",
    bg: "linear-gradient(135deg, #003d22 0%, #006B3F 40%, #0a8a5c 100%)",
    initial: "SME",
  },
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
    bg: "linear-gradient(135deg, #6b0f1a 0%, #CE1126 60%, #8b1a2e 100%)",
    initial: "TX",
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
    bg: "linear-gradient(135deg, #003d22 0%, #006B3F 60%, #0a8a5c 100%)",
    initial: "GR",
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
    bg: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 55%, #006B3F 100%)",
    initial: "RG",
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
    bg: "linear-gradient(135deg, #3d2800 0%, #7a5200 55%, #FCD116 100%)",
    initial: "FP",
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
    bg: "linear-gradient(135deg, #6b0f1a 0%, #CE1126 55%, #3d2800 100%)",
    initial: "VA",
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
    bg: "linear-gradient(135deg, #0f4c35 0%, #0f766e 55%, #0a4a6e 100%)",
    initial: "PR",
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
    bg: "linear-gradient(135deg, #6b0f1a 0%, #8b1a2e 40%, #FCD116 100%)",
    initial: "YE",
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
    readTime: "8 min read",
    bg: "linear-gradient(135deg, #0a0f2e 0%, #0f3460 55%, #0f766e 100%)",
    initial: "QB",
  },
];

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Get unique categories from blog posts
  const categories = Array.from(new Set(blogPosts.map((p) => p.category)));

  // Filter logic
  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = !selectedCategory || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #003d22 0%, #006B3F 40%, #CE1126 100%)",
          }}
        >
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Resources & Insights
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Expert articles on accounting, tax compliance, payroll management,
              and financial best practices for Ghanaian businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-2">Latest Articles</h2>
            <p className="text-gray-600">Practical guides and insights for your business</p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-8 flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full font-semibold transition-all ${
                !selectedCategory
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All Topics
            </button>

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className="mb-8">
            <p className="text-gray-600">
              {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"} found
              {searchQuery && ` matching "${searchQuery}"`}
              {selectedCategory && ` in ${selectedCategory}`}
            </p>
          </div>

          {/* No Results Message */}
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No articles found matching your search.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory(null);
                }}
                className="text-green-600 font-semibold hover:underline"
              >
                Clear filters and see all articles
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => {
                return (
                  <Link key={post.id} href={`/resources/${post.slug}`}>
                    <article className="group bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col cursor-pointer">
                      <div
                        className="relative h-48 overflow-hidden flex items-center justify-center group-hover:brightness-110 transition-all"
                        style={{ background: post.bg }}
                      >
                        <div className="text-center text-white select-none">
                          <div className="text-5xl font-black opacity-20 mb-1">{post.initial}</div>
                        </div>
                        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
                          {post.category}
                        </div>
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 mb-4 text-sm flex-1 line-clamp-2">{post.excerpt}</p>
                        <div className="border-t border-gray-200 pt-4 mt-auto">
                          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                            <div className="flex items-center space-x-1">
                              <User className="w-3 h-3" />
                              <span>{post.author}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{post.readTime}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400">
                              {new Date(post.date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </span>
                            <ArrowRight className="w-4 h-4 text-green-600 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">Have a Question?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Can't find the answer you're looking for? Contact us and we'll help.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-navy-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-navy-900/90 transition-all"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
