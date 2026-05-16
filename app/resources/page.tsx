"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Clock, User, ArrowRight, Search, X } from "lucide-react";

const blogPosts = [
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
    image: "https://images.unsplash.com/photo-1553532666-cd5430e9b53e?w=800&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1554224311-beee415c15db?w=800&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1553532666-cd5430e9b53e?w=800&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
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
          className="absolute inset-0 bg-cover bg-center brightness-90"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1516534775068-bb57e39961c1?w=1920&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 to-navy-900/50" />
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
                      <div className="relative h-48 overflow-hidden bg-gray-200">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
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
