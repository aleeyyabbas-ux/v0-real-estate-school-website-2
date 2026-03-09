import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Breadcrumb } from '@/components/Breadcrumb'
import { projectsData } from '@/lib/projectsData'
import { ArrowLeft, MapPin, DollarSign, Calendar, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react'

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = projectsData.find(p => p.id === parseInt(id))
  
  if (!project) {
    return {
      title: 'Project Not Found | Blackhaus University',
      description: 'The project you are looking for does not exist.',
    }
  }

  return {
    title: `${project.studentName}'s Real Estate Project | Blackhaus University`,
    description: `View ${project.studentName}'s successful real estate investment project in ${project.cityState}. $${project.investmentReturn} ROI.`,
    openGraph: {
      title: `${project.studentName}'s Real Estate Project`,
      description: `Successful investment in ${project.cityState} with ${project.investmentReturn} return`,
      images: [project.image],
    },
  }
}

export default async function ProjectDetail({ params }: Props) {
  const { id } = await params
  const currentIndex = projectsData.findIndex(p => p.id === parseInt(id))
  const project = projectsData[currentIndex]

  if (!project) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-3xl font-bold mb-4">Project Not Found</h1>
            <p className="text-foreground/70 mb-6">The project you are looking for does not exist.</p>
            <Link href="/projects" className="text-accent hover:underline font-semibold">
              Back to Projects
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : projectsData[projectsData.length - 1]
  const nextProject = currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : projectsData[0]

  const projectImages = [project.image, ...Array(3).fill(null).map((_, i) => 
    `https://images.unsplash.com/photo-${1564013799919 + i}?w=500&h=400&fit=crop`
  )]

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'Student Projects', href: '/projects' },
          { label: project.studentName }
        ]} 
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-96 md:h-[500px] overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
          <Image
            src={project.image}
            alt={`${project.studentName}'s project at ${project.street}`}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          
          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-6 right-6 bg-accent text-accent-foreground px-4 py-2 rounded-full font-semibold text-sm">
              Featured Project
            </div>
          )}
        </section>

        {/* Main Content Grid - 70/30 Layout */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left Column - 70% */}
              <div className="lg:col-span-2 space-y-8">
                {/* Project Header */}
                <div>
                  <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">{project.street}</h1>
                  <p className="font-body text-lg text-foreground/70 flex items-center gap-2">
                    <MapPin className="text-accent" size={20} />
                    {project.cityState}
                  </p>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: 'Acquisition', value: project.acquisitionCost },
                    { label: 'Construction', value: project.constructionCost },
                    { label: 'Sale Price', value: project.soldPrice },
                    { label: 'Acquisition Date', value: project.acquisitionDate },
                    { label: 'Construction', value: project.constructionDate },
                    { label: 'ROI', value: project.investmentReturn }
                  ].map((metric, idx) => (
                    <div key={idx} className="bg-card rounded-lg p-4 border border-border/50">
                      <p className="font-body text-xs text-foreground/60 mb-1">{metric.label}</p>
                      <p className="font-display font-bold text-lg text-accent">{metric.value}</p>
                    </div>
                  ))}
                </div>

                {/* Problem vs Solution Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-red-50 to-red-50/50 dark:from-red-950/30 dark:to-red-950/10 rounded-lg p-6 border border-red-200/50 dark:border-red-900/30">
                    <h3 className="font-display text-xl font-bold mb-3 flex items-center gap-2">
                      <span className="text-red-600">⚠</span> The Challenge
                    </h3>
                    <p className="font-body text-sm text-foreground/80 leading-relaxed">
                      The property was in a transitional neighborhood with outdated systems and cosmetic issues that deterred standard buyers. Market conditions required a value-add strategy to maximize returns.
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-green-50/50 dark:from-green-950/30 dark:to-green-950/10 rounded-lg p-6 border border-green-200/50 dark:border-green-900/30">
                    <h3 className="font-display text-xl font-bold mb-3 flex items-center gap-2">
                      <span className="text-green-600">✓</span> Our Solution
                    </h3>
                    <p className="font-body text-sm text-foreground/80 leading-relaxed">
                      Strategic renovations focused on modernization, energy efficiency upgrades, and kitchen/bathroom improvements. Positioned property for premium market segment and successful rapid exit.
                    </p>
                  </div>
                </div>

                {/* Image Gallery */}
                <div>
                  <h3 className="font-display text-2xl font-bold mb-6">Project Gallery</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {projectImages.map((img, idx) => (
                      <div key={idx} className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
                        <Image
                          src={img}
                          alt={`Project image ${idx + 1}`}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Details */}
                <div className="bg-card rounded-lg p-8 border border-border/50">
                  <h3 className="font-display text-2xl font-bold mb-6">Project Timeline</h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-1 bg-accent rounded-full"></div>
                      <div>
                        <p className="font-display font-semibold text-sm text-accent">Acquisition</p>
                        <p className="font-body text-sm text-foreground/70">{project.acquisitionDate} - Purchased for {project.acquisitionCost}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-1 bg-accent rounded-full"></div>
                      <div>
                        <p className="font-display font-semibold text-sm text-accent">Construction</p>
                        <p className="font-body text-sm text-foreground/70">{project.constructionDate} - Invested {project.constructionCost}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-1 bg-accent rounded-full"></div>
                      <div>
                        <p className="font-display font-semibold text-sm text-accent">Sale</p>
                        <p className="font-body text-sm text-foreground/70">{project.soldDate} - Sold for {project.soldPrice}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - 30% Sticky Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                  {/* Student Info Card */}
                  <div className="bg-primary text-primary-foreground rounded-lg p-6">
                    <h3 className="font-display text-xl font-bold mb-4">About the Investor</h3>
                    <p className="font-body mb-4">{project.studentName}</p>
                    <p className="font-body text-sm text-primary-foreground/80 mb-6">
                      Successful real estate investor and Blackhaus Academy alumni, demonstrating the practical application of our methodology.
                    </p>
                    <a
                      href="/academy"
                      className="block w-full text-center bg-accent text-accent-foreground py-2 rounded-lg font-semibold hover:bg-secondary transition-colors"
                    >
                      Learn This Strategy
                    </a>
                  </div>

                  {/* Results Summary */}
                  <div className="bg-card rounded-lg p-6 border border-accent/30 space-y-3">
                    <div className="flex items-start justify-between">
                      <span className="font-body text-sm text-foreground/70">Total Investment</span>
                      <span className="font-display font-bold text-accent">
                        ${parseInt(project.acquisitionCost.replace(/\D/g, '')) + parseInt(project.constructionCost.replace(/\D/g, ''))}
                      </span>
                    </div>
                    <div className="h-px bg-border/50"></div>
                    <div className="flex items-start justify-between">
                      <span className="font-body text-sm text-foreground/70">Sale Price</span>
                      <span className="font-display font-bold text-green-600">{project.soldPrice}</span>
                    </div>
                    <div className="h-px bg-border/50"></div>
                    <div className="flex items-start justify-between">
                      <span className="font-body text-sm text-foreground/70">Return on Investment</span>
                      <span className="font-display font-bold text-lg text-accent flex items-center gap-1">
                        <TrendingUp size={18} /> {project.investmentReturn}
                      </span>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  {project.techStack && (
                    <div className="bg-card rounded-lg p-6 border border-border/50">
                      <h4 className="font-display font-bold mb-3">Investment Strategy</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, idx) => (
                          <span key={idx} className="text-xs bg-accent/20 text-accent px-2.5 py-1 rounded-full font-semibold">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Between Projects */}
        <section className="py-12 md:py-16 bg-card border-y border-border/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href={`/projects/${prevProject.id}`} className="group">
                <div className="flex items-center gap-4 p-4 rounded-lg border border-border/50 hover:border-accent/50 hover:bg-accent/10 transition-all">
                  <ChevronLeft size={24} className="text-accent flex-shrink-0" />
                  <div>
                    <p className="font-body text-xs text-foreground/60 uppercase">Previous Project</p>
                    <p className="font-display font-bold group-hover:text-accent transition-colors">{prevProject.studentName}</p>
                  </div>
                </div>
              </Link>

              <Link href={`/projects/${nextProject.id}`} className="group">
                <div className="flex items-center justify-between gap-4 p-4 rounded-lg border border-border/50 hover:border-accent/50 hover:bg-accent/10 transition-all">
                  <div className="text-right">
                    <p className="font-body text-xs text-foreground/60 uppercase">Next Project</p>
                    <p className="font-display font-bold group-hover:text-accent transition-colors">{nextProject.studentName}</p>
                  </div>
                  <ChevronRight size={24} className="text-accent flex-shrink-0" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Inspired by This Project?</h2>
            <p className="font-body text-base md:text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              {project.studentName} learned these investment strategies in our Academy. You can too. Start your journey to real estate success today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://blackhaus.kajabi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-all hover:scale-105"
              >
                Enroll in Academy
              </a>
              <Link
                href="/projects"
                className="border border-primary-foreground text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                View All Projects
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
