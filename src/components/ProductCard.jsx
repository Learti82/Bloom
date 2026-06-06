import { useRef } from 'react'
import { motion } from 'framer-motion'
import ProductImage from './ProductImage'

export default function ProductCard({ product, onAddToCart, index = 0 }) {
  const imageRef = useRef(null)

  const handleAdd = () => {
    const rect = imageRef.current?.getBoundingClientRect()
    onAddToCart(product, rect)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08 }}
      className="group flex flex-col"
    >
      {/* Product image */}
      <div
        ref={imageRef}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-soft"
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          gradient={product.gradient}
          className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream/70 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-brown-light backdrop-blur-sm">
          {product.category}
        </span>

        {/* Add to cart button — slides up on hover */}
        <div className="absolute inset-x-3 bottom-3 translate-y-[130%] opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={handleAdd}
            className="w-full rounded-full bg-brown py-3 text-xs uppercase tracking-[0.18em] text-cream transition-colors hover:bg-sage-dark"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="mt-4 flex items-start justify-between gap-2">
        <h3 className="font-serif text-lg leading-snug text-brown">{product.name}</h3>
        <span className="mt-0.5 shrink-0 text-sm font-medium text-brown-light">${product.price}</span>
      </div>
    </motion.div>
  )
}
