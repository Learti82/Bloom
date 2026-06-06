import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import { products } from '../data/products'

export default function FeaturedProducts({ onAddToCart }) {
  const featured = products.slice(0, 8)

  return (
    <section id="featured" className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mb-14 flex flex-col items-center text-center"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-sage-dark">Curated</span>
        <h2 className="mt-3 font-serif text-4xl text-brown sm:text-5xl">Featured Products</h2>
        <p className="mt-4 max-w-md text-brown-light">
          Our most-loved botanicals, chosen for skin that craves gentle care.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
        {featured.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  )
}
