import { Link } from 'react-router-dom'
import { SEO } from '@/components/seo/SEO'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Heart, ArrowRight } from 'lucide-react'

const tools = [
  {
    id: 'wellness-score',
    title: 'Wellness Score Calculator',
    description: 'Calculate your overall wellness score based on your lifestyle habits. Get personalized insights and recommendations.',
    icon: <Heart className="w-8 h-8" />,
    path: '/tools/wellness-score',
    color: 'bg-primary/10 text-primary',
  },
]

export function ToolsPage() {
  return (
    <>
      <SEO
        title="Interactive Tools"
        description="Use our free interactive tools to track and improve your wellness journey."
      />

      <div className="container py-8">
        <Breadcrumb items={[{ label: 'Tools' }]} />

        <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
          Interactive Tools
        </h1>
        <p className="text-secondary mb-12 max-w-2xl">
          Use our free interactive tools to assess, track, and improve your wellness journey. 
          Get personalized insights based on your lifestyle.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Card key={tool.id} className="group">
              <CardContent className="p-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl ${tool.color} mb-4`}>
                  {tool.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {tool.title}
                </h3>
                <p className="text-secondary mb-6">
                  {tool.description}
                </p>
                <Link to={tool.path}>
                  <Button variant="outline" className="w-full">
                    Try Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}
