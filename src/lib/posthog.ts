import posthog from 'posthog-js'
import { config } from './config'

export function initPostHog() {
  if (config.posthog.key && typeof window !== 'undefined') {
    posthog.init(config.posthog.key, {
      api_host: config.posthog.host,
      capture_pageview: true,
      capture_pageleave: true,
      autocapture: true,
    })
  }
}

export function trackEvent(eventName: string, properties?: Record<string, unknown>) {
  if (config.posthog.key) {
    posthog.capture(eventName, properties)
  }
}

export function identifyUser(userId: string, traits?: Record<string, unknown>) {
  if (config.posthog.key) {
    posthog.identify(userId, traits)
  }
}
