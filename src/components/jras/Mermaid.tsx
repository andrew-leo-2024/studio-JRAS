'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'

declare global {
  interface Window {
    mermaid?: {
      initialize: (config: any) => void
      run: (options?: {
        nodes?: HTMLElement[]
        suppressErrors?: boolean
      }) => Promise<void>
    }
  }
}

interface MermaidProps {
  chart: string
}

export function Mermaid({ chart }: MermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()
  const [isMermaidLoaded, setIsMermaidLoaded] = useState(false)

  useEffect(() => {
    if (window.mermaid) {
      setIsMermaidLoaded(true)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js'
    script.onload = () => {
      setIsMermaidLoaded(true)
    }
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  useEffect(() => {
    if (isMermaidLoaded && window.mermaid && containerRef.current) {
      window.mermaid.initialize({
        startOnLoad: true,
        theme: theme === 'dark' ? 'dark' : 'default',
        securityLevel: 'loose',
        fontFamily: 'Inter, sans-serif',
      })
      containerRef.current.innerHTML = chart
      containerRef.current.removeAttribute('data-processed')
      window.mermaid.run({ nodes: [containerRef.current] })
    }
  }, [chart, isMermaidLoaded, theme])

  return <div ref={containerRef} className="mermaid" />
}
