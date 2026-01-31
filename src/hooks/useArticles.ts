import { useQuery } from '@tanstack/react-query'
import { getArticles, getArticle, getFeaturedArticles, getRelatedArticles } from '@/lib/api'

export function useArticles(params?: { page?: number; pageSize?: number; category?: string }) {
  return useQuery({
    queryKey: ['articles', params],
    queryFn: () => getArticles(params),
  })
}

export function useArticle(slug: string) {
  return useQuery({
    queryKey: ['article', slug],
    queryFn: () => getArticle(slug),
    enabled: !!slug,
  })
}

export function useFeaturedArticles() {
  return useQuery({
    queryKey: ['articles', 'featured'],
    queryFn: getFeaturedArticles,
  })
}

export function useRelatedArticles(articleId: string) {
  return useQuery({
    queryKey: ['articles', 'related', articleId],
    queryFn: () => getRelatedArticles(articleId),
    enabled: !!articleId,
  })
}
