import { SEO } from '@/components/seo/SEO'
import { OrganizationSchema, WebSiteSchema } from '@/components/seo/Schema'
import { Hero } from '@/components/sections/Hero'
import { FeaturedArticles } from '@/components/sections/FeaturedArticles'
import { Categories } from '@/components/sections/Categories'
import { Newsletter } from '@/components/sections/Newsletter'

export function Home() {
  return (
    <>
      <SEO />
      <OrganizationSchema />
      <WebSiteSchema />
      
      <Hero />
      <FeaturedArticles />
      <Categories />
      <Newsletter />
    </>
  )
}
