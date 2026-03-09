// SEO metadata configuration for all pages
export const siteMetadata = {
  siteName: 'Blackhaus University',
  siteUrl: 'https://blackhaus.com',
  description: 'Master real estate investing and new construction with industry experts at Blackhaus University.',
  twitterHandle: '@blackhausuniv',
}

export const pageMetadata = {
  home: {
    title: 'Blackhaus University | Real Estate Investing & New Construction',
    description: 'Build wealth through strategic real estate investing. Learn from industry experts and join hundreds of successful investors building their real estate empire.',
    keywords: 'real estate investing, new construction, property development, real estate education',
  },
  academy: {
    title: 'Self-Pacing Programs | Blackhaus University',
    description: 'Master real estate investing with our self-paced programs. Buck to Bricks, Bricks to Bucks, and The Complete Edition courses taught by industry experts.',
    keywords: 'real estate courses, investing education, self-paced learning',
  },
  projects: {
    title: 'Student Projects | Blackhaus University',
    description: 'See real success stories from our students. Browse completed projects and property investments from Blackhaus University graduates.',
    keywords: 'real estate projects, student success stories, property investments',
  },
  about: {
    title: 'About Us | Blackhaus University',
    description: 'Learn about our mission to teach real estate investing and new construction development strategies from industry-leading experts.',
    keywords: 'about blackhaus, real estate experts, investment education',
  },
  blog: {
    title: 'Blog | Blackhaus University',
    description: 'Insights, strategies, and tips on real estate investing, property development, and building wealth.',
    keywords: 'real estate blog, investing tips, property development',
  },
  contact: {
    title: 'Contact Us | Blackhaus University',
    description: 'Get in touch with our team at Blackhaus University. We\'re here to help answer your questions about our programs.',
    keywords: 'contact, support',
  },
  help: {
    title: 'Help Center | Blackhaus University',
    description: 'Find answers to frequently asked questions about enrollment, courses, refunds, and more.',
    keywords: 'FAQ, help, support, troubleshooting',
  },
  glossary: {
    title: 'Real Estate Investment Glossary | Blackhaus University',
    description: 'Learn key real estate investing terms and definitions. Your guide to real estate investment terminology.',
    keywords: 'glossary, real estate terms, investment definitions',
  },
  testimonials: {
    title: 'Student Testimonials | Blackhaus University',
    description: 'Read success stories from real Blackhaus University students and see how they\'ve built wealth through real estate.',
    keywords: 'testimonials, reviews, student success',
  },
  careers: {
    title: 'Careers | Blackhaus University',
    description: 'Join our team! Explore career opportunities at Blackhaus University.',
    keywords: 'careers, jobs, employment',
  },
  terms: {
    title: 'Terms & Conditions | Blackhaus University',
    description: 'Read our terms and conditions for using Blackhaus University services.',
    keywords: 'terms, conditions, legal',
  },
  privacy: {
    title: 'Privacy Policy | Blackhaus University',
    description: 'Learn how we protect your privacy and handle your personal information.',
    keywords: 'privacy, data protection',
  },
  disclaimer: {
    title: 'Disclaimer | Blackhaus University',
    description: 'Important disclaimers and disclosures regarding real estate investing education.',
    keywords: 'disclaimer, disclosures',
  },
  sitemap: {
    title: 'Sitemap | Blackhaus University',
    description: 'Complete site map for Blackhaus University.',
    keywords: 'sitemap, site map',
  },
}

export function generateMetadata(page: keyof typeof pageMetadata) {
  const meta = pageMetadata[page]
  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: siteMetadata.siteUrl,
      siteName: siteMetadata.siteName,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      creator: siteMetadata.twitterHandle,
    },
  }
}
