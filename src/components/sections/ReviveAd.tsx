import { useEffect, useRef } from 'react'
import { config } from '@/lib/config'

interface ReviveAdProps {
  zoneId: number
  className?: string
}

export function ReviveAd({ zoneId, className = '' }: ReviveAdProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!config.revive.url || !containerRef.current) return

    const script = document.createElement('script')
    script.async = true
    script.src = `${config.revive.url}/www/delivery/asyncjs.php`
    
    const ins = document.createElement('ins')
    ins.setAttribute('data-revive-zoneid', zoneId.toString())
    ins.setAttribute('data-revive-id', config.revive.id.toString())

    containerRef.current.innerHTML = ''
    containerRef.current.appendChild(ins)
    containerRef.current.appendChild(script)
  }, [zoneId])

  if (!config.revive.url) return null

  return <div ref={containerRef} className={className} />
}

export function HeaderAd() {
  return (
    <ReviveAd 
      zoneId={config.revive.zones.header} 
      className="w-full flex justify-center py-2 bg-muted"
    />
  )
}

export function SidebarAd() {
  return (
    <ReviveAd 
      zoneId={config.revive.zones.sidebar} 
      className="sticky top-24"
    />
  )
}

export function InArticleAd1() {
  return (
    <ReviveAd 
      zoneId={config.revive.zones.inArticle1} 
      className="my-8"
    />
  )
}

export function InArticleAd2() {
  return (
    <ReviveAd 
      zoneId={config.revive.zones.inArticle2} 
      className="my-8"
    />
  )
}

export function StickyFooterAd() {
  if (!config.revive.url) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t shadow-lg">
      <div className="container py-2">
        <ReviveAd 
          zoneId={config.revive.zones.stickyFooter} 
          className="flex justify-center"
        />
      </div>
    </div>
  )
}
