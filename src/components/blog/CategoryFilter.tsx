import { Link, useParams } from 'react-router-dom'
import { config } from '@/lib/config'
import { cn } from '@/lib/utils'

export function CategoryFilter() {
  const { category: activeCategory } = useParams()

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      <Link
        to="/articles"
        className={cn(
          'px-4 py-2 rounded-full text-sm font-medium transition-colors',
          !activeCategory
            ? 'bg-primary text-white'
            : 'bg-muted text-secondary hover:bg-gray-200'
        )}
      >
        All
      </Link>
      {config.categories.map((cat) => (
        <Link
          key={cat.slug}
          to={`/articles/${cat.slug}`}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-colors',
            activeCategory === cat.slug
              ? 'bg-primary text-white'
              : 'bg-muted text-secondary hover:bg-gray-200'
          )}
        >
          {cat.name}
        </Link>
      ))}
    </div>
  )
}
