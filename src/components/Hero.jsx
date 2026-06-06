import { motion } from 'framer-motion'
import { heroImage } from '../data/products'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      {/* Editorial photograph with a soft gradient base (fallback) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 80% 10%, #EAF1E8 0%, #FDF8F3 45%), linear-gradient(160deg, #FDF8F3 0%, #F6ECE0 60%, #EDDBC8 100%)',
        }}
      />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      {/* Cream wash to keep the headline legible over the photo */}
      <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/70 to-cream/30" />
      {/* Soft organic blobs */}
      <motion.div
        animate={{ y: [0, -24, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-20 top-24 h-80 w-80 rounded-full bg-sage/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-16 bottom-10 h-72 w-72 rounded-full bg-[#E6C58E]/25 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="mb-6 inline-block text-xs uppercase tracking-[0.4em] text-sage-dark"
          >
            Premium Natural Skincare
          </motion.span>
          <motion.h1
            variants={item}
            className="font-serif text-5xl font-medium leading-[1.05] text-brown sm:text-7xl lg:text-8xl"
          >
            Skincare Rooted
            <br />
            <span className="italic text-sage-dark">in Nature</span>
          </motion.h1>
          <motion.p
            variants={item}
            className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-brown-light sm:text-lg"
          >
            Thoughtfully formulated botanicals for sensitive skin. Clean,
            cruelty-free, and dermatologist tested — the way nature intended.
          </motion.p>
          <motion.div
            variants={item}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#featured"
              className="rounded-full bg-brown px-9 py-4 text-sm uppercase tracking-[0.18em] text-cream transition-all duration-300 hover:bg-sage-dark hover:shadow-soft-lg"
            >
              Shop Now
            </a>
            <a
              href="#story"
              className="rounded-full border border-brown/30 px-9 py-4 text-sm uppercase tracking-[0.18em] text-brown transition-all duration-300 hover:border-brown hover:bg-brown hover:text-cream"
            >
              Learn More
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-brown-muted"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block"
        >
          Scroll
        </motion.span>
      </motion.div>
    </section>
  )
}
