import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Star } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          {/* Social Proof Badge */}
          <div className="inline-flex items-center gap-2 bg-white shadow-md rounded-full px-4 py-2 mb-8">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-white" />
              ))}
            </div>
            <span className="text-sm text-secondary">
              <strong className="text-foreground">50,000+</strong> readers trust us
            </span>
            <div className="flex items-center gap-0.5 text-warning">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-medium">4.8</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6 leading-tight">
            Transform Your Life,{' '}
            <span className="text-primary">One Day at a Time</span>
          </h1>
          
          <p className="text-xl text-secondary mb-8 max-w-2xl mx-auto">
            Discover expert-curated lifestyle tips, wellness advice, and inspiration 
            for living your best life. Join thousands who are already thriving.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/articles">
              <Button size="lg">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/tools/wellness-score">
              <Button variant="outline" size="lg">
                Take Wellness Quiz
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-secondary">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success" />
              Daily Updates
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success" />
              Expert-Curated
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success" />
              100% Free
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
