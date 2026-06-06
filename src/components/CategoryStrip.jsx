import { motion } from 'framer-motion'
import { categories } from '../data/products'
import ProductImage from './ProductImage'

export default function CategoryStrip() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mb-14 text-center"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-sage-dark">Explore</span>
        <h2 className="mt-3 font-serif text-4xl text-brown sm:text-5xl">Shop by Category</h2>
      </motion.div>

      <div className="grid grid-cols-2 gap-8 sm:gap-12 md:grid-cols-4">
        {categories.map((cat, i) => (
          <motion.a
            key={cat.name}
            href="#featured"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group flex flex-col items-center"
          >
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.06 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="relative aspect-square w-32 overflow-hidden rounded-full shadow-soft sm:w-40 md:w-44"
              >
                <ProductImage
                  src={cat.image}
                  alt={cat.name}
                  gradient={cat.gradient}
                  className="absolute inset-0 h-full w-full"
                />
                {/* Color tint overlay on hover */}
                <span
                  className="absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ backgroundColor: cat.tint }}
                />
              </motion.div>
            </div>
            <span className="mt-5 font-serif text-xl text-brown transition-colors group-hover:text-sage-dark sm:text-2xl">
              {cat.name}
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
