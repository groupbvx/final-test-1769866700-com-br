import { useParams } from 'react-router-dom'
import { SEO } from '@/components/seo/SEO'
import { ArticleSchema, BreadcrumbSchema } from '@/components/seo/Schema'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { ArticleCard } from '@/components/blog/ArticleCard'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { Newsletter } from '@/components/sections/Newsletter'
import { InArticleAd1, InArticleAd2, SidebarAd } from '@/components/sections/ReviveAd'
import { useArticle, useRelatedArticles } from '@/hooks/useArticles'
import { formatDate } from '@/lib/utils'
import { config } from '@/lib/config'
import { Clock, User, Calendar } from 'lucide-react'

export function ArticleDetail() {
  const { slug } = useParams()
  const { data: article, isLoading, error } = useArticle(slug || '')
  const { data: relatedArticles } = useRelatedArticles(article?.id || '')

  if (isLoading) {
    return (
      <div className="container py-8">
        <Skeleton className="h-6 w-48 mb-4" />
        <Skeleton className="h-12 w-full mb-4" />
        <Skeleton className="h-96 w-full mb-8" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    )
  }

  if (error || !article) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-heading font-bold text-foreground mb-4">
          Article Not Found
        </h1>
        <p className="text-secondary">
          The article you're looking for doesn't exist or has been removed.
        </p>
      </div>
    )
  }

  const articleUrl = `${config.siteUrl}/artigo/${article.slug}`
  const breadcrumbItems = [
    { label: 'Articles', href: '/articles' },
    { label: article.category, href: `/articles/${article.category.toLowerCase().replace(/\s+/g, '-')}` },
    { label: article.title },
  ]

  return (
    <>
      <SEO
        title={article.title}
        description={article.excerpt}
        image={article.image}
        type="article"
        publishedTime={article.publishedAt}
        author={article.author.name}
      />
      <ArticleSchema article={article} />
      <BreadcrumbSchema
        items={breadcrumbItems.map((item, i) => ({
          name: item.label,
          url: item.href || `${config.siteUrl}/artigo/${article.slug}`,
        }))}
      />

      <article className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <Breadcrumb items={breadcrumbItems} />

            <header className="mb-8">
              <Badge variant="primary" className="mb-4">{article.category}</Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-secondary mb-6">
                <div className="flex items-center gap-2">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="font-medium text-foreground">{article.author.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(article.publishedAt)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{article.readingTime} min read</span>
                </div>
              </div>

              <ShareButtons url={articleUrl} title={article.title} />
            </header>

            <figure className="mb-8">
              <img
                src={article.image}
                alt={article.title}
                className="w-full rounded-xl object-cover aspect-video"
              />
            </figure>

            <InArticleAd1 />

            <div 
              className="prose prose-lg max-w-none mb-8"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            <InArticleAd2 />

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 py-6 border-t">
                {article.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            )}

            {/* Share at bottom */}
            <div className="py-6 border-t">
              <h4 className="text-lg font-heading font-bold mb-4">Share this article</h4>
              <ShareButtons url={articleUrl} title={article.title} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <SidebarAd />
          </aside>
        </div>

        {/* Related Articles */}
        {relatedArticles && relatedArticles.length > 0 && (
          <section className="mt-16 pt-16 border-t">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </section>
        )}
      </article>

      <Newsletter />
    </>
  )
}
