import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

interface CourseCardProps {
  title: string
  description: string
  level: string
  duration: string
  image: string
  enrollUrl: string
}

export function CourseCard({
  title,
  description,
  level,
  duration,
  image,
  enrollUrl,
}: CourseCardProps) {
  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-border/50 hover:border-accent/30">
      <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className="text-xs font-body font-semibold text-accent bg-accent/15 px-3 py-1.5 rounded-full">
            {level}
          </span>
          <span className="text-xs font-body text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full">⏱ {duration}</span>
        </div>
        <h3 className="font-display text-xl font-bold mb-2 line-clamp-2 group-hover:text-accent transition-colors">{title}</h3>
        <p className="text-foreground/70 font-body text-sm mb-6 line-clamp-3">{description}</p>
        <a
          href={enrollUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all group/btn"
        >
          Enroll <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  )
}

interface ProjectCardProps {
  title: string
  description: string
  location: string
  status: string
  image: string
}

export function ProjectCard({
  title,
  description,
  location,
  status,
  image,
}: ProjectCardProps) {
  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-border/50 hover:border-accent/30">
      <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-body text-xs font-semibold shadow-lg">
          {status}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-bold mb-2 line-clamp-2 group-hover:text-accent transition-colors">{title}</h3>
        <p className="text-foreground/70 font-body text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center gap-2 text-muted-foreground font-body text-sm">
          <span>📍</span>
          {location}
        </div>
      </div>
    </div>
  )
}

interface BlogCardProps {
  title: string
  excerpt: string
  date: string
  category: string
  image: string
  slug: string
}

export function BlogCard({
  title,
  excerpt,
  date,
  category,
  image,
  slug,
}: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`}>
      <div className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-border/50 hover:border-accent/30">
        <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className="text-xs font-body font-semibold text-accent bg-accent/15 px-3 py-1.5 rounded-full">
              {category}
            </span>
            <span className="text-xs font-body text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full">📅 {date}</span>
          </div>
          <h3 className="font-display text-lg font-bold mb-3 line-clamp-2 group-hover:text-accent transition-colors">{title}</h3>
          <p className="text-foreground/70 font-body text-sm line-clamp-3 mb-4">{excerpt}</p>
          <div className="text-accent font-body font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all group/link">
            Read More <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  )
}
