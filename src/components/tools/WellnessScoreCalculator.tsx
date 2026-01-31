import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { trackEvent } from '@/lib/posthog'
import { Heart, Activity, Brain, Moon, Apple, Users, RefreshCw } from 'lucide-react'

interface Question {
  id: string
  question: string
  icon: React.ReactNode
  options: Array<{ label: string; value: number }>
}

const questions: Question[] = [
  {
    id: 'exercise',
    question: 'How often do you exercise?',
    icon: <Activity className="w-6 h-6" />,
    options: [
      { label: 'Never', value: 1 },
      { label: '1-2 times/week', value: 2 },
      { label: '3-4 times/week', value: 3 },
      { label: '5+ times/week', value: 4 },
    ],
  },
  {
    id: 'sleep',
    question: 'How many hours do you sleep per night?',
    icon: <Moon className="w-6 h-6" />,
    options: [
      { label: 'Less than 5', value: 1 },
      { label: '5-6 hours', value: 2 },
      { label: '7-8 hours', value: 4 },
      { label: 'More than 8', value: 3 },
    ],
  },
  {
    id: 'nutrition',
    question: 'How would you rate your eating habits?',
    icon: <Apple className="w-6 h-6" />,
    options: [
      { label: 'Poor', value: 1 },
      { label: 'Fair', value: 2 },
      { label: 'Good', value: 3 },
      { label: 'Excellent', value: 4 },
    ],
  },
  {
    id: 'stress',
    question: 'How do you manage stress?',
    icon: <Brain className="w-6 h-6" />,
    options: [
      { label: 'Not well', value: 1 },
      { label: 'Sometimes struggle', value: 2 },
      { label: 'Usually okay', value: 3 },
      { label: 'Very well', value: 4 },
    ],
  },
  {
    id: 'social',
    question: 'How often do you connect with friends/family?',
    icon: <Users className="w-6 h-6" />,
    options: [
      { label: 'Rarely', value: 1 },
      { label: 'Once a month', value: 2 },
      { label: 'Weekly', value: 3 },
      { label: 'Daily', value: 4 },
    ],
  },
]

export function WellnessScoreCalculator() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [showResults, setShowResults] = useState(false)

  const handleAnswer = (questionId: string, value: number) => {
    const newAnswers = { ...answers, [questionId]: value }
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
      trackEvent('wellness_score_completed', {
        score: calculateScore(newAnswers),
      })
    }
  }

  const calculateScore = (ans: Record<string, number>) => {
    const total = Object.values(ans).reduce((sum, val) => sum + val, 0)
    const maxScore = questions.length * 4
    return Math.round((total / maxScore) * 100)
  }

  const getScoreMessage = (score: number) => {
    if (score >= 80) return { label: 'Excellent', color: 'text-success', message: 'You\'re doing great! Keep up the healthy habits.' }
    if (score >= 60) return { label: 'Good', color: 'text-primary', message: 'You\'re on the right track. Small improvements can make a big difference.' }
    if (score >= 40) return { label: 'Fair', color: 'text-warning', message: 'There\'s room for improvement. Start with one small change.' }
    return { label: 'Needs Attention', color: 'text-error', message: 'Consider focusing on building healthier habits. Start small.' }
  }

  const reset = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
  }

  if (showResults) {
    const score = calculateScore(answers)
    const { label, color, message } = getScoreMessage(score)

    return (
      <div className="text-center">
        <div className="relative inline-flex items-center justify-center mb-6">
          <svg className="w-40 h-40 transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              className="text-muted"
            />
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              strokeDasharray={440}
              strokeDashoffset={440 - (440 * score) / 100}
              className="text-primary transition-all duration-1000"
            />
          </svg>
          <div className="absolute">
            <div className="text-4xl font-bold text-foreground">{score}</div>
            <div className="text-sm text-secondary">out of 100</div>
          </div>
        </div>

        <h3 className={`text-2xl font-heading font-bold mb-2 ${color}`}>{label}</h3>
        <p className="text-secondary mb-8 max-w-md mx-auto">{message}</p>

        <Button onClick={reset} variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          Take Again
        </Button>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div>
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-secondary mb-2">
          <span>Question {currentQuestion + 1} of {questions.length}</span>
          <span>{Math.round(((currentQuestion) / questions.length) * 100)}% complete</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full text-primary mb-4">
          {question.icon}
        </div>
        <h3 className="text-xl font-heading font-bold text-foreground">
          {question.question}
        </h3>
      </div>

      {/* Options */}
      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        {question.options.map((option) => (
          <button
            key={option.label}
            onClick={() => handleAnswer(question.id, option.value)}
            className="p-4 rounded-lg border-2 border-muted hover:border-primary hover:bg-primary/5 transition-colors text-center"
          >
            <span className="font-medium text-foreground">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
