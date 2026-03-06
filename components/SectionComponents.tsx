import Link from 'next/link'
import Image from 'next/image'

interface HeroProps {
  title: string
  subtitle: string
  cta1Text?: string
  cta1Href?: string
  cta2Text?: string
  cta2Href?: string
  backgroundImage?: string
}

export function HeroSection({
  title,
  subtitle,
  cta1Text,
  cta1Href,
  cta2Text,
  cta2Href,
  backgroundImage,
}: HeroProps) {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      {backgroundImage && (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt="Hero background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
      )}

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
        <div className="mb-3 inline-block">
          <span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-xs font-body font-semibold">
            Welcome to Excellence
          </span>
        </div>
        
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-3 text-balance leading-tight">
          {title}
        </h1>
        <p className="font-body text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto text-balance leading-relaxed">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {cta1Text && cta1Href && (
            <a
              href={cta1Href}
              target={cta1Href.startsWith('http') ? '_blank' : undefined}
              rel={cta1Href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-body font-semibold hover:bg-accent/90 transition-all duration-300 inline-block shadow-lg hover:shadow-xl hover:scale-105"
            >
              {cta1Text}
            </a>
          )}
          {cta2Text && cta2Href && (
            <Link
              href={cta2Href}
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-body font-semibold hover:bg-white/20 transition-all duration-300 inline-block border border-white/20"
            >
              {cta2Text}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

export function StatsSection() {
  const stats = [
    { number: "5000+", label: "Students Educated" },
    { number: "$2.5B+", label: "In Projects Developed" },
    { number: "98%", label: "Student Satisfaction" },
    { number: "15+", label: "Years Experience" },
  ]

  return (
    <section className="bg-gradient-to-r from-primary via-primary/95 to-primary text-primary-foreground py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="font-display text-4xl md:text-5xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.number}
              </div>
              <p className="font-body text-primary-foreground/85 text-xs md:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FeatureSection() {
  const features = [
    {
      icon: "📚",
      title: "Comprehensive Curriculum",
      description: "Learn from beginner fundamentals to advanced development strategies with structured, progressive courses.",
    },
    {
      icon: "👥",
      title: "Expert Mentors",
      description: "Get guided by successful real estate developers with decades of combined experience in the industry.",
    },
    {
      icon: "🎯",
      title: "Actionable Strategies",
      description: "Receive practical, battle-tested strategies you can implement immediately in your investments.",
    },
    {
      icon: "🤝",
      title: "Active Community",
      description: "Connect with like-minded investors, share deals, and build powerful partnerships that last.",
    },
  ]

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-body font-semibold mb-3">
            Why We&apos;re Different
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Why Choose Blackhaus University?</h2>
          <p className="font-body text-base text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            We&apos;ve built the most comprehensive real estate education platform with proven results and world-class instruction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, idx) => (
            <div key={idx} className="group bg-card p-5 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-border/50 hover:border-accent/30">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
              <h3 className="font-display text-lg font-bold mb-2 text-foreground">{feature.title}</h3>
              <p className="font-body text-sm text-foreground/70 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
