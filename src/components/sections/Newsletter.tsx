import { useNewsletter } from '@/hooks/useNewsletter'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Mail, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

export function Newsletter() {
  const { email, setEmail, subscribe, isLoading, isSuccess, isError } = useNewsletter()

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary-hover">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Mail className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Get Inspired Weekly
          </h2>
          
          <p className="text-white/80 mb-8 text-lg">
            Join 50,000+ readers getting our best lifestyle tips and inspiration 
            delivered directly to their inbox.
          </p>

          {isSuccess ? (
            <div className="flex items-center justify-center gap-2 bg-white/20 rounded-lg py-4 px-6">
              <CheckCircle className="w-6 h-6 text-success" />
              <span className="text-white font-medium">
                Thanks for subscribing! Check your inbox.
              </span>
            </div>
          ) : (
            <form onSubmit={subscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
              />
              <Button
                type="submit"
                variant="secondary"
                disabled={isLoading}
                className="whitespace-nowrap"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Subscribing...
                  </>
                ) : (
                  'Subscribe Free'
                )}
              </Button>
            </form>
          )}

          {isError && (
            <div className="flex items-center justify-center gap-2 mt-4 text-white/80">
              <AlertCircle className="w-5 h-5" />
              <span>Something went wrong. Please try again.</span>
            </div>
          )}

          <p className="text-white/60 text-sm mt-4">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
