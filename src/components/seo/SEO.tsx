import { Helmet } from 'react-helmet-async'
import { config } from '@/lib/config'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
  author?: string
  noindex?: boolean
}

export function SEO({
  title,
  description = config.siteDescription,
  image,
  type = 'website',
  publishedTime,
  author,
  noindex = false,
}: SEOProps) {
  const pageTitle = title ? `${title} | ${config.siteName}` : config.siteName
  const ogImage = image || `${config.siteUrl}/og-image.png`

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={config.siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Article specific */}
      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && author && (
        <meta property="article:author" content={author} />
      )}
    </Helmet>
  )
}
