import { useState } from 'react'
import type { ReactNode } from 'react'

export function FrameImage({
  src,
  alt,
  fallback,
  focus = 'center',
  zoom = 1,
  wide = false,
  tall = false,
}: {
  src: string
  alt: string
  fallback: ReactNode
  focus?: string
  zoom?: number
  wide?: boolean
  tall?: boolean
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`frame-media${wide ? ' wide' : ''}${tall ? ' tall' : ''}`}>
      {!loaded && fallback}
      <img
        ref={(node) => {
          if (node?.complete && node.naturalWidth > 0) setLoaded(true)
        }}
        src={src}
        alt={alt}
        hidden={!loaded}
        style={{ objectPosition: focus, transform: zoom === 1 ? undefined : `scale(${zoom})` }}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
      />
    </div>
  )
}
