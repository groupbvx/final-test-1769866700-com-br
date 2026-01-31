import { Link } from 'react-router-dom'
import { Card, CardImage, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Clock, User } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import type { Article } from '@/lib/api'

interface ArticleCardProps {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link to={`/artigo/${article.slug}`}>
      <Card className="h-full flex flex-col group">
        <div className="relative overflow-hidden">
          <CardImage
            src={article.image}
            alt={article.title}
            className="group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <Badge variant="primary">{article.category}</Badge>
          </div>
        </div>
        <CardContent className="flex-1 flex flex-col">
          <h3 className="text-lg font-heading font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          <p className="text-secondary text-sm mb-4 line-clamp-2 flex-1">
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between text-xs text-secondary">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span>{article.author.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span>{formatDate(article.publishedAt)}</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{article.readingTime} min</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
