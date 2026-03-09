'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { ArrowRight, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import { projectsData } from '@/lib/projectsData'

const TECH_COLORS: Record<string, { bg: string; text: string }> = {
  'React': { bg: 'bg-blue-500/20', text: 'text-blue-600' },
  'Vue.js': { bg: 'bg-emerald-500/20', text: 'text-emerald-600' },
  'React Native': { bg: 'bg-cyan-500/20', text: 'text-cyan-600' },
  'Flutter': { bg: 'bg-purple-500/20', text: 'text-purple-600' },
  'Tailwind': { bg: 'bg-teal-500/20', text: 'text-teal-600' },
  'Next.js': { bg: 'bg-slate-500/20', text: 'text-slate-600' },
  'Firebase': { bg: 'bg-orange-500/20', text: 'text-orange-600' },
  'TypeScript': { bg: 'bg-blue-500/20', text: 'text-blue-600' },
  'Node.js': { bg: 'bg-lime-500/20', text: 'text-lime-600' },
  'PostgreSQL': { bg: 'bg-red-500/20', text: 'text-red-600' },
  'GraphQL': { bg: 'bg-pink-500/20', text: 'text-pink-600' },
  'Dart': { bg: 'bg-indigo-500/20', text: 'text-indigo-600' },
  'Figma': { bg: 'bg-purple-500/20', text: 'text-purple-600' },
  'Adobe XD': { bg: 'bg-pink-500/20', text: 'text-pink-600' },
  'Sketch': { bg: 'bg-amber-500/20', text: 'text-amber-600' },
}

export function ProjectsListing() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Web', 'Mobile', 'Design']

  // Filter projects based on search and category
  const filteredProjects = useMemo(() => {
    return projectsData.filter(project => {
      const matchesSearch =
        project.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.street.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.cityState.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  // Separate featured and regular projects
  const featuredProjects = filteredProjects.filter(p => p.featured)
  const regularProjects = filteredProjects.filter(p => !p.featured)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <div className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-foreground/50" size={20} />
            <input
              type="text"
              placeholder="Search by student name, street, or city..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-card border border-border/50 rounded-lg font-body text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-body font-semibold text-sm whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-accent text-accent-foreground shadow-md'
                  : 'bg-card border border-border/50 text-foreground hover:border-accent/50 hover:bg-card/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Projects Grid */}
        {featuredProjects.length > 0 && (
          <div className="mb-12">
            <h3 className="font-display text-xl md:text-2xl font-bold mb-6">Featured Projects</h3>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {featuredProjects.map(project => (
                <motion.div key={project.id} variants={itemVariants}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="h-full"
                  >
                    <div className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow border border-accent/40 bg-gradient-to-br from-accent/10 to-transparent h-full flex flex-col">
                      <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                        <Image
                          src={project.image}
                          alt={project.studentName}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full font-body text-xs font-bold">
                          FEATURED
                        </div>
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="font-display text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                          {project.studentName}
                        </h3>
                        <div className="text-foreground/70 font-body text-sm mb-4">
                          <p className="font-semibold">{project.street}</p>
                          <p>{project.cityState}</p>
                        </div>

                        {/* Tech Stack Badges */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.techStack.map(tech => {
                            const colors = TECH_COLORS[tech] || {
                              bg: 'bg-accent/20',
                              text: 'text-accent',
                            }
                            return (
                              <span
                                key={tech}
                                className={`${colors.bg} ${colors.text} px-3 py-1 rounded-full font-body text-xs font-semibold transition-all hover:scale-105`}
                              >
                                {tech}
                              </span>
                            )
                          })}
                        </div>

                        <div className="space-y-2 font-body text-sm text-foreground/70 mb-4 flex-grow">
                          <div className="flex justify-between">
                            <span>Acquisition:</span>
                            <span className="text-accent font-semibold">{project.acquisitionCost}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Sold:</span>
                            <span className="text-accent font-semibold">{project.soldPrice}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>ROI:</span>
                            <span className="text-accent font-semibold">{project.investmentReturn}</span>
                          </div>
                        </div>

                        <a
                          href="#"
                          className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all group/btn"
                        >
                          View Details{' '}
                          <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}

        {/* Regular Projects Grid */}
        {regularProjects.length > 0 && (
          <div>
            {featuredProjects.length > 0 && (
              <h3 className="font-display text-xl md:text-2xl font-bold mb-6">All Projects</h3>
            )}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {regularProjects.map(project => (
                <motion.div key={project.id} variants={itemVariants}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="h-full"
                  >
                    <div className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow border border-border/50 hover:border-accent/30 h-full flex flex-col">
                      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                        <Image
                          src={project.image}
                          alt={project.studentName}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="font-display text-lg font-bold mb-2 group-hover:text-accent transition-colors">
                          {project.studentName}
                        </h3>
                        <div className="text-foreground/70 font-body text-sm mb-3">
                          <p className="font-semibold">{project.street}</p>
                          <p>{project.cityState}</p>
                        </div>

                        {/* Tech Stack Badges */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.techStack.map(tech => {
                            const colors = TECH_COLORS[tech] || {
                              bg: 'bg-accent/20',
                              text: 'text-accent',
                            }
                            return (
                              <span
                                key={tech}
                                className={`${colors.bg} ${colors.text} px-2 py-1 rounded-full font-body text-xs font-semibold transition-all hover:scale-105`}
                              >
                                {tech}
                              </span>
                            )
                          })}
                        </div>

                        <div className="space-y-1 font-body text-xs text-foreground/70 mb-4 flex-grow">
                          <div className="flex justify-between">
                            <span>Acquisition:</span>
                            <span className="text-accent font-semibold">{project.acquisitionCost}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Sold:</span>
                            <span className="text-accent font-semibold">{project.soldPrice}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>ROI:</span>
                            <span className="text-accent font-semibold">{project.investmentReturn}</span>
                          </div>
                        </div>

                        <a
                          href="#"
                          className="inline-flex items-center gap-2 text-accent font-body font-semibold text-sm hover:gap-3 transition-all group/btn"
                        >
                          View Details{' '}
                          <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="font-body text-foreground/70 text-lg">
              No projects found matching your search. Try adjusting your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
