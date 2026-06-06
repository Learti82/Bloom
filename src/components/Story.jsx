import { motion } from 'framer-motion'

const stats = [
  { label: '100% Natural', detail: 'Plant-derived actives' },
  { label: 'Cruelty Free', detail: 'Never tested on animals' },
  { label: 'Dermatologist Tested', detail: 'Clinically reviewed' },
  { label: 'Recyclable Packaging', detail: 'Glass & recycled card' },
]

export default function Story() {
  return (
    <section id="story" className="bg-sage-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        {/* Left — editorial text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs uppercase tracking-[0.35em] text-sage-dark">Our Story</span>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-brown sm:text-5xl lg:text-6xl">
            Formulated for sensitive skin since{' '}
            <span className="italic text-sage-dark">2018</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-brown-light">
            Bloom began in a small studio with a single belief: that skincare
            should be as kind as it is effective. Every formula is built around
            gentle botanicals, free from harsh additives, and made to be loved
            by even the most reactive skin.
          </p>
          <a
            href="#featured"
            className="mt-8 inline-block border-b border-brown pb-1 text-sm uppercase tracking-[0.18em] text-brown transition-colors hover:border-sage hover:text-sage-dark"
          >
            Discover the range
          </a>
        </motion.div>

        {/* Right — stats grid */}
        <div className="grid grid-cols-2 gap-5 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-2xl bg-cream p-6 shadow-soft sm:p-8"
            >
              <h3 className="font-serif text-2xl text-brown sm:text-3xl">{stat.label}</h3>
              <p className="mt-2 text-sm text-brown-muted">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
