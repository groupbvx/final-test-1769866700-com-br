import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { subscribeNewsletter } from '@/lib/api'
import { trackEvent } from '@/lib/posthog'

export function useNewsletter() {
  const [email, setEmail] = useState('')

  const mutation = useMutation({
    mutationFn: subscribeNewsletter,
    onSuccess: () => {
      trackEvent('newsletter_subscribe', { email })
      setEmail('')
    },
    onError: (error) => {
      trackEvent('newsletter_subscribe_error', { error: error.message })
    },
  })

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      mutation.mutate(email)
    }
  }

  return {
    email,
    setEmail,
    subscribe,
    isLoading: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
  }
}
