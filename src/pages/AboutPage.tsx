import { SEO } from '@/components/seo/SEO'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { Newsletter } from '@/components/sections/Newsletter'
import { config } from '@/lib/config'
import { Sparkles, Heart, Target, Users } from 'lucide-react'

const values = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Wellness First',
    description: 'We believe that true success starts with taking care of yourself.',
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Actionable Content',
    description: 'Every article includes practical tips you can implement today.',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Community Driven',
    description: 'We learn from and grow with our community of readers.',
  },
]

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about our mission to help you live your best life through curated lifestyle content."
      />

      <div className="container py-8">
        <Breadcrumb items={[{ label: 'About' }]} />

        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full text-primary mb-6">
              <Sparkles className="w-10 h-10" />
            </div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              About {config.siteName}
            </h1>
            <p className="text-xl text-secondary">
              Empowering you to transform your life, one day at a time.
            </p>
          </div>

          <div className="prose prose-lg max-w-none mb-16">
            <h2>Our Mission</h2>
            <p>
              At {config.siteName}, we believe that everyone deserves to live a fulfilling, 
              balanced life. Our mission is to provide you with the knowledge, tools, and 
              inspiration you need to make positive changes in your daily life.
            </p>

            <h2>What We Do</h2>
            <p>
              We curate and create content across wellness, self-improvement, health, 
              mindfulness, and productivity. Our team of experts and contributors research, 
              write, and produce articles that are not only informative but also actionable.
            </p>

            <h2>Our Promise</h2>
            <p>
              We promise to deliver content that respects your time and intelligence. 
              No clickbait, no fluff – just genuine insights and practical advice that 
              you can use to improve your life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full text-primary mb-4">
                  {value.icon}
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-secondary text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-muted rounded-xl p-8 text-center">
            <h3 className="text-xl font-heading font-bold text-foreground mb-2">
              Join Our Community
            </h3>
            <p className="text-secondary mb-4">
              Over 50,000 readers trust us for their daily dose of lifestyle inspiration.
            </p>
            <div className="flex justify-center gap-8 text-sm">
              <div>
                <span className="block text-2xl font-bold text-primary">50K+</span>
                <span className="text-secondary">Readers</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-primary">1K+</span>
                <span className="text-secondary">Articles</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-primary">4.8</span>
                <span className="text-secondary">Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Newsletter />
    </>
  )
}
