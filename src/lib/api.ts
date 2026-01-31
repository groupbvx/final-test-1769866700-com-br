import { config } from './config'

export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  category: string
  author: {
    name: string
    avatar: string
  }
  publishedAt: string
  readingTime: number
  tags: string[]
}

export interface ArticleListResponse {
  articles: Article[]
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

export interface Category {
  slug: string
  name: string
  count: number
}

const API_BASE = `${config.contentApiBaseUrl}/api/v1/sites/${config.siteId}`

async function fetchApi<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`)
  }

  return response.json()
}

export async function getArticles(params?: {
  page?: number
  pageSize?: number
  category?: string
}): Promise<ArticleListResponse> {
  const searchParams = new URLSearchParams()
  if (params?.page) searchParams.set('page', params.page.toString())
  if (params?.pageSize) searchParams.set('pageSize', params.pageSize.toString())
  if (params?.category) searchParams.set('category', params.category)

  const query = searchParams.toString()
  return fetchApi<ArticleListResponse>(`/articles${query ? `?${query}` : ''}`)
}

export async function getArticle(slug: string): Promise<Article> {
  return fetchApi<Article>(`/articles/${slug}`)
}

export async function getFeaturedArticles(): Promise<Article[]> {
  const response = await fetchApi<ArticleListResponse>('/articles?featured=true&pageSize=6')
  return response.articles
}

export async function getRelatedArticles(articleId: string, limit = 3): Promise<Article[]> {
  const response = await fetchApi<ArticleListResponse>(`/articles/${articleId}/related?limit=${limit}`)
  return response.articles
}

export async function getCategories(): Promise<Category[]> {
  return fetchApi<Category[]>('/categories')
}

export async function subscribeNewsletter(email: string): Promise<{ success: boolean }> {
  const response = await fetch(`${config.apiUrl}/api/v1/newsletter/subscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, siteId: config.siteId }),
  })

  if (!response.ok) {
    throw new Error('Failed to subscribe')
  }

  return response.json()
}
