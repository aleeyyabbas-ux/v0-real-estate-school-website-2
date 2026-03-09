'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-4 px-4 sm:px-6 lg:px-8">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            {item.href ? (
              <Link
                href={item.href}
                className="text-accent hover:text-accent/80 transition-colors font-body text-sm"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground font-body text-sm">{item.label}</span>
            )}
            {index < items.length - 1 && (
              <ChevronRight size={16} className="text-foreground/50" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
