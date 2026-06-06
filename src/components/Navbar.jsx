import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SearchIcon, AccountIcon, BagIcon, MenuIcon, CloseIcon, LeafLogo } from './Icons'
import { navCategories } from '../data/products'

export default function Navbar({ cartCount, onCartClick, bagRef, cartBump }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/85 backdrop-blur-md shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-6'
        }`}
      >
        {/* Left — categories (desktop) / menu toggle (mobile) */}
        <div className="flex flex-1 items-center">
          <ul className="hidden items-center gap-8 lg:flex">
            {navCategories.map((cat) => (
              <li key={cat}>
                <a
                  href="#featured"
                  className="group relative text-sm uppercase tracking-[0.18em] text-brown-light transition-colors hover:text-brown"
                >
                  {cat}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-sage transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
          <button
            className="text-brown lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>

        {/* Center — logo */}
        <a href="#top" className="flex flex-1 items-center justify-center gap-2 text-brown">
          <LeafLogo className={`text-sage transition-all duration-500 ${scrolled ? 'h-7 w-7' : 'h-9 w-9'}`} />
          <span
            className={`font-serif font-medium tracking-[0.3em] transition-all duration-500 ${
              scrolled ? 'text-xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            BLOOM
          </span>
        </a>

        {/* Right — icons */}
        <div className="flex flex-1 items-center justify-end gap-4 sm:gap-5 text-brown">
          <button aria-label="Search" className="hidden transition-transform hover:scale-110 sm:block">
            <SearchIcon className="h-5 w-5" />
          </button>
          <button aria-label="Account" className="hidden transition-transform hover:scale-110 sm:block">
            <AccountIcon className="h-5 w-5" />
          </button>
          <button
            ref={bagRef}
            onClick={onCartClick}
            aria-label="Open cart"
            className="relative transition-transform hover:scale-110"
          >
            <motion.span
              animate={cartBump ? { scale: [1, 1.25, 1] } : {}}
              transition={{ duration: 0.4 }}
              className="block"
            >
              <BagIcon className="h-6 w-6" />
            </motion.span>
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-sage text-[11px] font-medium text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-brown/10 bg-cream/95 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {navCategories.map((cat) => (
                <li key={cat}>
                  <a
                    href="#featured"
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-sm uppercase tracking-[0.18em] text-brown-light"
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
