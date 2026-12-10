interface BrandLogoProps {
  compact?: boolean
  onDark?: boolean
}

export function BrandLogo({ compact = false, onDark = false }: BrandLogoProps) {
  return (
    <div
      className={`brand-wordmark ${compact ? 'is-compact' : ''} ${onDark ? 'on-dark' : ''}`}
      aria-label="Meat Proxy"
    >
      <span className="word-meat">meat</span>
      <span className="word-proxy-tag">
        proxy<span className="word-cursor" aria-hidden="true">_</span>
      </span>
    </div>
  )
}
