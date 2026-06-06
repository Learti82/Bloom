import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSent(true)
    setEmail('')
    setTimeout(() => setSent(false), 3500)
  }

  return (
    <section className="bg-cream-200">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl px-6 py-20 text-center sm:py-28"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-sage-dark">Stay in bloom</span>
        <h2 className="mt-3 font-serif text-4xl text-brown sm:text-5xl">
          Join our inner circle
        </h2>
        <p className="mt-4 text-brown-light">
          Be first to know about new rituals, seasonal launches, and gentle
          skincare wisdom. No noise, just bloom.
        </p>

        <form onSubmit={handleSubmit} className="mt-9 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 rounded-full border border-brown/20 bg-cream px-6 py-4 text-sm text-brown placeholder:text-brown-muted focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/30"
          />
          <button
            type="submit"
            className="rounded-full bg-brown px-8 py-4 text-sm uppercase tracking-[0.18em] text-cream transition-colors hover:bg-sage-dark"
          >
            Subscribe
          </button>
        </form>

        <AnimatePresence>
          {sent && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 text-sm text-sage-dark"
            >
              Thank you — welcome to Bloom. ✿
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
