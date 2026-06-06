import { useState } from 'react'

// Renders a product photo over its gradient. The gradient shows while the
// image loads and remains visible as a graceful fallback if the image fails.
export default function ProductImage({ src, alt, gradient, className = '', imgClassName = '' }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative ${className}`} style={{ background: gradient }}>
      {src && !failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  )
}
