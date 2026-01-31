import { SEO } from '@/components/seo/SEO'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { WellnessScoreCalculator } from '@/components/tools/WellnessScoreCalculator'
import { Card, CardContent } from '@/components/ui/Card'
import { Newsletter } from '@/components/sections/Newsletter'

export function WellnessScoreTool() {
  return (
    <>
      <SEO
        title="Wellness Score Calculator"
        description="Calculate your overall wellness score based on lifestyle habits. Get personalized insights and recommendations."
      />

      <div className="container py-8">
        <Breadcrumb
          items={[
            { label: 'Tools', href: '/tools' },
            { label: 'Wellness Score Calculator' },
          ]}
        />

        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Wellness Score Calculator
            </h1>
            <p className="text-secondary">
              Answer a few questions about your lifestyle habits to discover your overall 
              wellness score and get personalized recommendations.
            </p>
          </div>

          <Card>
            <CardContent className="p-8">
              <WellnessScoreCalculator />
            </CardContent>
          </Card>

          <div className="mt-12 text-center text-sm text-secondary">
            <p>
              This tool is for informational purposes only and should not replace 
              professional medical advice. Always consult with healthcare professionals 
              for personalized guidance.
            </p>
          </div>
        </div>
      </div>

      <Newsletter />
    </>
  )
}
