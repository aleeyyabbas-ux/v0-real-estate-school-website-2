'use client'

import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { BlogCard } from '@/components/CardComponents'
import { blogPostsData } from '@/lib/blogData'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useParams } from 'next/navigation'

export default function BlogPost() {
  const params = useParams()
  const slug = params.slug as string

  const post = blogPostsData.find(p => p.slug === slug)
  const currentIndex = blogPostsData.findIndex(p => p.slug === slug)
  const previousPost = currentIndex > 0 ? blogPostsData[currentIndex - 1] : null
  const nextPost = currentIndex < blogPostsData.length - 1 ? blogPostsData[currentIndex + 1] : null

  if (!post) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-24">
            <h1 className="font-display text-4xl font-bold mb-4">Post Not Found</h1>
            <Link href="/blog" className="text-accent font-body font-semibold hover:underline">
              Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const relatedPosts = blogPostsData
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3)

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      <main className="flex-1">
        {/* Article Header */}
        <section className="bg-primary text-primary-foreground py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6">
              <ArrowLeft size={16} /> Back to Blog
            </Link>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-body font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-xs font-body text-primary-foreground/80">{post.date}</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 text-balance">{post.title}</h1>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-body font-semibold">{post.author}</p>
                <p className="font-body text-sm text-primary-foreground/80">{post.readTime}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <article className="prose prose-invert max-w-none">
              <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-12 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📝</div>
                  <p className="text-foreground/60 font-body">{post.title}</p>
                </div>
              </div>

              <div className="font-body text-lg leading-relaxed text-foreground/80 space-y-6">
                {post.content.split('\n\n').map((paragraph, idx) => {
                  if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                    return (
                      <h2 key={idx} className="font-display text-2xl font-bold text-foreground mt-8 mb-4">
                        {paragraph.replace(/\*\*/g, '')}
                      </h2>
                    )
                  }
                  if (paragraph.startsWith('- ')) {
                    return (
                      <ul key={idx} className="space-y-2 ml-4">
                        {paragraph.split('\n').map((item, itemIdx) => (
                          <li key={itemIdx} className="list-disc">
                            {item.replace('- ', '')}
                          </li>
                        ))}
                      </ul>
                    )
                  }
                  return <p key={idx}>{paragraph}</p>
                })}
              </div>
            </article>

            {/* Author Bio */}
            <div className="bg-card rounded-lg p-8 my-12 border border-border">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">👤</span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg">{post.author}</h4>
                  <p className="font-body text-foreground/70">
                    {post.author === 'James Peterson'
                      ? 'Founder & CEO with 15+ years in real estate development'
                      : 'Real estate professional and Blackhaus instructor'}
                  </p>
                </div>
              </div>
            </div>

            {/* Share Section */}
            <div className="py-8 border-t border-b border-border mb-12">
              <p className="font-body font-semibold mb-4">Share this article:</p>
              <div className="flex gap-4">
                <a href="#" className="text-accent hover:text-secondary transition-colors font-body font-semibold">
                  LinkedIn
                </a>
                <a href="#" className="text-accent hover:text-secondary transition-colors font-body font-semibold">
                  Twitter
                </a>
                <a href="#" className="text-accent hover:text-secondary transition-colors font-body font-semibold">
                  Email
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="py-16 md:py-24 bg-card">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedPosts.map(relatedPost => (
                  <BlogCard key={relatedPost.id} {...relatedPost} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Navigation */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {previousPost ? (
                <Link href={`/blog/${previousPost.slug}`} className="group">
                  <div className="bg-card p-6 rounded-lg hover:shadow-lg transition-shadow">
                    <p className="text-sm text-muted-foreground font-body mb-2 flex items-center gap-2">
                      <ArrowLeft size={16} /> Previous Post
                    </p>
                    <h3 className="font-display font-bold group-hover:text-accent transition-colors line-clamp-2">
                      {previousPost.title}
                    </h3>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextPost ? (
                <Link href={`/blog/${nextPost.slug}`} className="group md:text-right">
                  <div className="bg-card p-6 rounded-lg hover:shadow-lg transition-shadow">
                    <p className="text-sm text-muted-foreground font-body mb-2 flex items-center gap-2 md:justify-end">
                      Next Post <ArrowRight size={16} />
                    </p>
                    <h3 className="font-display font-bold group-hover:text-accent transition-colors line-clamp-2">
                      {nextPost.title}
                    </h3>
                  </div>
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
