'use client'

import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { BlogCard } from '@/components/CardComponents'
import { blogPostsData } from '@/lib/blogData'
import { Search } from 'lucide-react'
import { useState } from 'react'

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = ['All', ...new Set(blogPostsData.map(post => post.category))]
  const filteredPosts = blogPostsData.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-3 text-balance">
            Blackhaus Blog
          </h1>
          <p className="font-body text-base md:text-lg text-primary-foreground/90 max-w-2xl">
            Industry insights, market analysis, and real estate investment strategies. Stay ahead of the curve.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* Search Bar */}
        <section className="py-6 bg-card border-b border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center bg-background rounded-lg border border-border/50 px-4 py-3 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20 transition-all">
              <Search size={20} className="text-foreground/50 mr-2" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent font-body text-sm text-foreground placeholder:text-foreground/50 focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Advertisement Space 1 - Top Banner */}
        <section className="py-6 bg-gradient-to-r from-accent/10 to-accent/5 border-b border-accent/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-card rounded-lg border border-accent/30 p-8 text-center">
              <p className="font-body text-xs text-foreground/60 mb-2 uppercase tracking-wide">Advertisement</p>
              <div className="bg-background rounded-lg h-32 md:h-24 flex items-center justify-center border border-border/50">
                <p className="font-body text-sm text-foreground/40">Ad Space 1 - Horizontal Banner</p>
              </div>
            </div>
          </div>
        </section>
        {/* Featured Post */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-6">Latest Article</h2>

            <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-56 md:h-full min-h-80 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl mb-3">📰</div>
                    <p className="text-foreground/60 font-body text-xs">{blogPostsData[0].title}</p>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-body font-semibold text-accent bg-accent/10 px-2 py-1 rounded-full">
                      {blogPostsData[0].category}
                    </span>
                    <span className="text-xs font-body text-muted-foreground">{blogPostsData[0].date}</span>
                  </div>

                  <h3 className="font-display text-xl md:text-2xl font-bold mb-3">{blogPostsData[0].title}</h3>
                  <p className="font-body text-sm text-foreground/70 mb-4 line-clamp-3">{blogPostsData[0].excerpt}</p>

                  <a
                    href={`/blog/${blogPostsData[0].slug}`}
                    className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all w-fit text-sm"
                  >
                    Read Full Article →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Advertisement Space 2 - Between Featured & Grid */}
        <section className="py-6 bg-background border-b border-border/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg border border-primary/20 p-8 text-center">
              <p className="font-body text-xs text-foreground/60 mb-2 uppercase tracking-wide">Advertisement</p>
              <div className="bg-card rounded-lg h-28 md:h-20 flex items-center justify-center border border-border/50">
                <p className="font-body text-sm text-foreground/40">Ad Space 2 - Horizontal Banner</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-4 bg-card border-b border-border sticky top-16 z-40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              <span className="font-body text-xs font-semibold text-foreground/70 whitespace-nowrap">Filter:</span>
              <div className="flex gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1 rounded-full font-body text-xs font-semibold whitespace-nowrap transition-colors ${
                      selectedCategory === category
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-background text-foreground hover:bg-muted'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid with Sidebar Ad */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Main Posts Grid - 3 columns on lg screens */}
              <div className="lg:col-span-3">
                {filteredPosts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredPosts.map(post => (
                      <BlogCard key={post.id} {...post} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="font-body text-base text-foreground/70">No posts found matching your search.</p>
                  </div>
                )}
              </div>

              {/* Sidebar - Advertisement Space 3 */}
              <div className="lg:col-span-1">
                <div className="sticky top-32 bg-gradient-to-b from-accent/10 to-accent/5 rounded-lg border border-accent/30 p-6 text-center space-y-6">
                  <div>
                    <p className="font-body text-xs text-foreground/60 mb-3 uppercase tracking-wide">Advertisement</p>
                    <div className="bg-card rounded-lg h-80 flex items-center justify-center border border-border/50">
                      <p className="font-body text-sm text-foreground/40 px-2">Ad Space 3<br/>Sidebar</p>
                    </div>
                  </div>

                  {/* Featured Resources Box */}
                  <div className="bg-card rounded-lg p-4 border border-border/50">
                    <h4 className="font-display font-bold text-sm mb-3">Featured Resources</h4>
                    <ul className="space-y-2">
                      <li>
                        <a href="/academy" className="text-accent hover:text-accent/80 font-body text-xs transition-colors">
                          → Explore Academy
                        </a>
                      </li>
                      <li>
                        <a href="/projects" className="text-accent hover:text-accent/80 font-body text-xs transition-colors">
                          → Student Projects
                        </a>
                      </li>
                      <li>
                        <a href="/contact" className="text-accent hover:text-accent/80 font-body text-xs transition-colors">
                          → Get in Touch
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-12 md:py-16 bg-primary text-primary-foreground">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Stay Updated</h2>
            <p className="font-body text-base text-primary-foreground/90 mb-6">
              Get the latest real estate insights and investment strategies delivered to your inbox.
            </p>

            <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-primary-foreground text-foreground font-body placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
              <button
                type="submit"
                className="bg-accent text-accent-foreground px-5 py-2 rounded-lg font-body font-semibold hover:bg-secondary transition-colors whitespace-nowrap text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
