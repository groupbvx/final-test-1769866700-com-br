import { Link } from 'react-router-dom'
import { useFeaturedArticles } from '@/hooks/useArticles'
import { ArticleCard } from '@/components/blog/ArticleCard'
import { ArticleCardSkeleton } from '@/components/ui/Skeleton'
import { Button } from '@/components/ui/Button'
import { ArrowRight } from 'lucide-react'

export function FeaturedArticles() {
  const { data: articles, isLoading, error } = useFeaturedArticles()

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
              Latest Articles
            </h2>
            <p className="text-secondary max-w-xl">
              Explore our most recent content curated to help you live better every day.
            </p>
          </div>
          <Link to="/articles" className="mt-4 md:mt-0">
            <Button variant="ghost">
              View All Articles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ArticleCardSkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-12 text-secondary">
            <p>Unable to load articles. Please try again later.</p>
          </div>
        )}

        {articles && articles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}

        {articles && articles.length === 0 && (
          <div className="text-center py-12 text-secondary">
            <p>No articles found. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  )
}
