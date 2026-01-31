import { Link } from 'react-router-dom'
import { config } from '@/lib/config'
import { Heart, Sparkles, Activity, Brain, Target } from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Brain: <Brain className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
}

export function Categories() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Explore by Category
          </h2>
          <p className="text-secondary max-w-xl mx-auto">
            Find content tailored to your interests and goals.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {config.categories.map((category) => (
            <Link
              key={category.slug}
              to={`/articles/${category.slug}`}
              className="group flex flex-col items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                {iconMap[category.icon] || <Sparkles className="w-6 h-6" />}
              </div>
              <h3 className="font-medium text-foreground text-center">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
