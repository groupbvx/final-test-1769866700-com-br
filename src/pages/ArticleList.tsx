import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { SEO } from '@/components/seo/SEO'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { ArticleCard } from '@/components/blog/ArticleCard'
import { CategoryFilter } from '@/components/blog/CategoryFilter'
import { ArticleCardSkeleton } from '@/components/ui/Skeleton'
import { Button } from '@/components/ui/Button'
import { useArticles } from '@/hooks/useArticles'
import { config } from '@/lib/config'

export function ArticleList() {
  const { category } = useParams()
  const [page, setPage] = useState(1)
  const pageSize = 12

  const { data, isLoading, error } = useArticles({
    page,
    pageSize,
    category,
  })

  const categoryName = category
    ? config.categories.find((c) => c.slug === category)?.name || category
    : null

  const breadcrumbItems = categoryName
    ? [
        { label: 'Articles', href: '/articles' },
        { label: categoryName },
      ]
    : [{ label: 'Articles' }]

  return (
    <>
      <SEO
        title={categoryName ? `${categoryName} Articles` : 'Articles'}
        description={`Explore our ${categoryName?.toLowerCase() || ''} articles for lifestyle tips and inspiration.`}
      />

      <div className="container py-8">
        <Breadcrumb items={breadcrumbItems} />

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
          {categoryName ? `${categoryName} Articles` : 'All Articles'}
        </h1>
        <p className="text-secondary mb-8 max-w-2xl">
          Explore our curated collection of lifestyle articles to help you live better every day.
        </p>

        <CategoryFilter />

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: pageSize }).map((_, i) => (
              <ArticleCardSkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-12 text-secondary">
            <p>Unable to load articles. Please try again later.</p>
          </div>
        )}

        {data && data.articles.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>

            {/* Pagination */}
            {data.pagination.totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                <Button
                  variant="outline"
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="flex items-center px-4 text-secondary">
                  Page {page} of {data.pagination.totalPages}
                </span>
                <Button
                  variant="outline"
                  onClick={() => setPage(page + 1)}
                  disabled={page === data.pagination.totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}

        {data && data.articles.length === 0 && (
          <div className="text-center py-12 text-secondary">
            <p>No articles found in this category. Check back soon!</p>
          </div>
        )}
      </div>
    </>
  )
}
