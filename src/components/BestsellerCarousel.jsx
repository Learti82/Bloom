import { useRef } from 'react'
import { motion } from 'framer-motion'
import { products } from '../data/products'
import { ArrowLeftIcon, ArrowRightIcon } from './Icons'
import ProductImage from './ProductImage'

export default function BestsellerCarousel({ onAddToCart }) {
  const scrollRef = useRef(null)
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 6)

  const scrollBy = (dir) => {
    const el = scrollRef.current
    if (!el) return
    const amount = el.clientWidth * 0.8
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mb-10 flex items-end justify-between gap-4"
      >
        <div>
          <span className="text-xs uppercase tracking-[0.35em] text-sage-dark">Loved by many</span>
          <h2 className="mt-3 font-serif text-4xl text-brown sm:text-5xl">Bestsellers</h2>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => scrollBy(-1)}
            aria-label="Previous"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brown/20 text-brown transition-all hover:border-brown hover:bg-brown hover:text-cream"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
          <button
            onClick={() => scrollBy(1)}
            aria-label="Next"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brown/20 text-brown transition-all hover:border-brown hover:bg-brown hover:text-cream"
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
      </motion.div>

      <div
        ref={scrollRef}
        className="no-scrollbar snap-x-mandatory flex gap-6 overflow-x-auto scroll-smooth pb-4"
      >
        {bestsellers.map((product) => (
          <div
            key={product.id}
            className="snap-start w-[78%] shrink-0 sm:w-[46%] lg:w-[31%]"
          >
            <CarouselCard product={product} onAddToCart={onAddToCart} />
          </div>
        ))}
      </div>
    </section>
  )
}

function CarouselCard({ product, onAddToCart }) {
  const imageRef = useRef(null)
  const handleAdd = () => onAddToCart(product, imageRef.current?.getBoundingClientRect())

  return (
    <div className="group">
      <div
        ref={imageRef}
        className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl shadow-soft"
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          gradient={product.gradient}
          className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream/70 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-brown-light backdrop-blur-sm">
          Bestseller
        </span>
        <div className="absolute inset-x-3 bottom-3 translate-y-[130%] opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={handleAdd}
            className="w-full rounded-full bg-brown py-3 text-xs uppercase tracking-[0.18em] text-cream transition-colors hover:bg-sage-dark"
          >
            Add to Cart
          </button>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-2">
        <h3 className="font-serif text-lg text-brown">{product.name}</h3>
        <span className="mt-0.5 shrink-0 text-sm font-medium text-brown-light">${product.price}</span>
      </div>
    </div>
  )
}
