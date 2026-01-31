import { Link } from 'react-router-dom'
import { SEO } from '@/components/seo/SEO'
import { Button } from '@/components/ui/Button'
import { Home, Search, ArrowLeft } from 'lucide-react'

export function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" noindex />

      <div className="container py-20">
        <div className="max-w-lg mx-auto text-center">
          <div className="text-8xl font-heading font-bold text-primary/20 mb-4">
            404
          </div>
          <h1 className="text-3xl font-heading font-bold text-foreground mb-4">
            Page Not Found
          </h1>
          <p className="text-secondary mb-8">
            Oops! The page you're looking for doesn't exist or has been moved.
            Don't worry, let's get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/">
              <Button>
                <Home className="w-4 h-4 mr-2" />
                Go Home
              </Button>
            </Link>
            <Link to="/articles">
              <Button variant="outline">
                <Search className="w-4 h-4 mr-2" />
                Browse Articles
              </Button>
            </Link>
          </div>

          <button
            onClick={() => window.history.back()}
            className="mt-6 inline-flex items-center text-secondary hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </button>
        </div>
      </div>
    </>
  )
}
