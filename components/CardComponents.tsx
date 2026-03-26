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
  isMasteryBundle?: boolean
}

export function CourseCard({
  title,
  description,
  level,
  duration,
  image,
  enrollUrl,
  isMasteryBundle = false,
}: CourseCardProps) {
  return (
    <div className={`group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2 transition-all duration-300 border flex flex-col h-full ${isMasteryBundle ? 'border-accent/40 shadow-lg shadow-accent/5' : 'border-border/50 hover:border-accent/40'}`}>
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 flex-shrink-0">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {isMasteryBundle && (
          <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-3 py-1 rounded-full font-body text-xs font-bold">
            PREMIUM
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="text-xs font-body font-semibold text-accent bg-accent/15 px-2 py-1 rounded-full">
            {level}
          </span>
        </div>
        <h3 className={`font-display font-bold mb-3 line-clamp-2 transition-colors ${isMasteryBundle ? 'text-lg text-accent' : 'text-base group-hover:text-accent'}`}>{title}</h3>
        <p className="text-foreground/70 font-body text-sm mb-6 line-clamp-3 flex-grow">{description}</p>
        <div className="flex justify-end mt-auto">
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
    </div>
  )
}

interface ProjectCardProps {
  studentName: string
  street: string
  cityState: string
  acquisitionDate: string
  acquisitionCost: string
  constructionDate: string
  constructionCost: string
  soldDate: string
  soldPrice: string
  image: string
}

export function ProjectCard({
  studentName,
  street,
  cityState,
  acquisitionDate,
  acquisitionCost,
  constructionDate,
  constructionCost,
  soldDate,
  soldPrice,
  image,
}: ProjectCardProps) {
  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2 transition-all duration-300 border border-border/50 hover:border-accent/40">
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
        <Image
          src={image}
          alt={studentName}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg font-bold mb-2 group-hover:text-accent transition-colors">{studentName}</h3>
        <div className="text-foreground/70 font-body text-xs mb-3">
          <p>{street}</p>
          <p>{cityState}</p>
        </div>
        <div className="space-y-2 font-body text-xs text-foreground/70">
          <div className="flex justify-between items-start">
            <span>Acquisition:</span>
            <div className="text-accent font-semibold">{acquisitionCost}</div>
          </div>
          <div className="flex justify-between items-start">
            <span>Construction:</span>
            <div className="text-accent font-semibold">{constructionCost}</div>
          </div>
          <div className="flex justify-between items-start">
            <span>Sold:</span>
            <div className="text-accent font-semibold">{soldPrice}</div>
          </div>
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
      <div className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-border/50 hover:border-accent/40">
        <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="text-xs font-body font-semibold text-accent bg-accent/15 px-2 py-1 rounded-full">
              {category}
            </span>
            <span className="text-xs font-body text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">📅 {date}</span>
          </div>
          <h3 className="font-display text-base font-bold mb-2 line-clamp-2 group-hover:text-accent transition-colors">{title}</h3>
          <p className="text-foreground/70 font-body text-xs line-clamp-2 mb-3">{excerpt}</p>
          <div className="text-accent font-body font-semibold text-xs flex items-center gap-1 group-hover:gap-2 transition-all group/link">
            Read More <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  )
}
