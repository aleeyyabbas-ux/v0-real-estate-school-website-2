'use client'

import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { BlogCard } from '@/components/CardComponents'
import { blogPostsData } from '@/lib/blogData'
import { useState } from 'react'

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', ...new Set(blogPostsData.map(post => post.category))]
  const filteredPosts =
    selectedCategory === 'All' ? blogPostsData : blogPostsData.filter(post => post.category === selectedCategory)

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Blackhaus Blog
          </h1>
          <p className="font-body text-lg md:text-xl text-primary-foreground/90 max-w-2xl">
            Industry insights, market analysis, and real estate investment strategies. Stay ahead of the curve.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* Featured Post */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Latest Article</h2>

            <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-64 md:h-full min-h-96 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📰</div>
                    <p className="text-foreground/60 font-body">{blogPostsData[0].title}</p>
                  </div>
                </div>

                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-body font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {blogPostsData[0].category}
                    </span>
                    <span className="text-xs font-body text-muted-foreground">{blogPostsData[0].date}</span>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">{blogPostsData[0].title}</h3>
                  <p className="font-body text-foreground/70 mb-6 line-clamp-3">{blogPostsData[0].excerpt}</p>

                  <a
                    href={`/blog/${blogPostsData[0].slug}`}
                    className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all w-fit"
                  >
                    Read Full Article →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-card border-b border-border sticky top-16 z-40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              <span className="font-body text-sm font-semibold text-foreground/70 whitespace-nowrap">Filter:</span>
              <div className="flex gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full font-body text-sm font-semibold whitespace-nowrap transition-colors ${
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

        {/* Blog Posts Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map(post => (
                  <BlogCard key={post.id} {...post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="font-body text-lg text-foreground/70">No posts found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Stay Updated</h2>
            <p className="font-body text-lg text-primary-foreground/90 mb-8">
              Get the latest real estate insights and investment strategies delivered to your inbox.
            </p>

            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground text-foreground font-body placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-semibold hover:bg-secondary transition-colors whitespace-nowrap"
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
