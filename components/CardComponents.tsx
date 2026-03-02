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
    <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-body font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
            {level}
          </span>
          <span className="text-xs font-body text-muted-foreground">{duration}</span>
        </div>
        <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
        <p className="text-foreground/70 font-body text-sm mb-4">{description}</p>
        <a
          href={enrollUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all"
        >
          Enroll <ArrowRight size={16} />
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
    <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <div className="relative h-56 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full font-body text-xs font-semibold">
          {status}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
        <p className="text-foreground/70 font-body text-sm mb-3">{description}</p>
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
      <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer">
        <div className="relative h-48 w-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-body font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
              {category}
            </span>
            <span className="text-xs font-body text-muted-foreground">{date}</span>
          </div>
          <h3 className="font-display text-lg font-bold mb-2 line-clamp-2">{title}</h3>
          <p className="text-foreground/70 font-body text-sm line-clamp-3">{excerpt}</p>
          <div className="mt-4 text-accent font-body font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
            Read More <ArrowRight size={14} />
          </div>
        </div>
      </div>
    </Link>
  )
}
