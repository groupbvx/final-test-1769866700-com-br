import { Facebook, Twitter, Linkedin, Link2, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { trackEvent } from '@/lib/posthog'

interface ShareButtonsProps {
  url: string
  title: string
}

export function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
  }

  const handleShare = (platform: string) => {
    trackEvent('article_share', { platform, url })
    window.open(shareLinks[platform as keyof typeof shareLinks], '_blank', 'width=600,height=400')
  }

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    trackEvent('article_share', { platform: 'copy_link', url })
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-secondary mr-2">Share:</span>
      <button
        onClick={() => handleShare('facebook')}
        className="p-2 rounded-full bg-muted hover:bg-gray-200 transition-colors"
        aria-label="Share on Facebook"
      >
        <Facebook className="w-4 h-4 text-secondary" />
      </button>
      <button
        onClick={() => handleShare('twitter')}
        className="p-2 rounded-full bg-muted hover:bg-gray-200 transition-colors"
        aria-label="Share on Twitter"
      >
        <Twitter className="w-4 h-4 text-secondary" />
      </button>
      <button
        onClick={() => handleShare('linkedin')}
        className="p-2 rounded-full bg-muted hover:bg-gray-200 transition-colors"
        aria-label="Share on LinkedIn"
      >
        <Linkedin className="w-4 h-4 text-secondary" />
      </button>
      <button
        onClick={handleCopyLink}
        className="p-2 rounded-full bg-muted hover:bg-gray-200 transition-colors"
        aria-label="Copy link"
      >
        {copied ? (
          <CheckCircle className="w-4 h-4 text-success" />
        ) : (
          <Link2 className="w-4 h-4 text-secondary" />
        )}
      </button>
    </div>
  )
}
