import { useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CategoryStrip from './components/CategoryStrip'
import FeaturedProducts from './components/FeaturedProducts'
import Story from './components/Story'
import BestsellerCarousel from './components/BestsellerCarousel'
import CartSidebar from './components/CartSidebar'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

export default function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [cartBump, setCartBump] = useState(false)
  const [flyers, setFlyers] = useState([])
  const bagRef = useRef(null)

  const cartCount = cart.reduce((sum, it) => sum + it.qty, 0)

  const triggerBump = () => {
    setCartBump(true)
    setTimeout(() => setCartBump(false), 420)
  }

  const addToCart = useCallback((product, sourceRect) => {
    // Fly-to-cart animation
    const bagRect = bagRef.current?.getBoundingClientRect()
    if (sourceRect && bagRect) {
      const flyId = `${product.id}-${Date.now()}`
      setFlyers((prev) => [
        ...prev,
        {
          id: flyId,
          gradient: product.gradient,
          image: product.image,
          start: {
            x: sourceRect.left + sourceRect.width / 2 - 28,
            y: sourceRect.top + sourceRect.height / 2 - 28,
          },
          end: {
            x: bagRect.left + bagRect.width / 2 - 28,
            y: bagRect.top + bagRect.height / 2 - 28,
          },
        },
      ])
    }

    // Update cart state
    setCart((prev) => {
      const existing = prev.find((it) => it.id === product.id)
      if (existing) {
        return prev.map((it) => (it.id === product.id ? { ...it, qty: it.qty + 1 } : it))
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }, [])

  const handleFlyComplete = (flyId) => {
    setFlyers((prev) => prev.filter((f) => f.id !== flyId))
    triggerBump()
  }

  const incQty = (id) =>
    setCart((prev) => prev.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it)))
  const decQty = (id) =>
    setCart((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, qty: it.qty - 1 } : it))
        .filter((it) => it.qty > 0),
    )
  const removeItem = (id) => setCart((prev) => prev.filter((it) => it.id !== id))

  return (
    <div className="relative overflow-x-hidden">
      <Navbar
        cartCount={cartCount}
        cartBump={cartBump}
        bagRef={bagRef}
        onCartClick={() => setCartOpen(true)}
      />

      <main>
        <Hero />
        <CategoryStrip />
        <FeaturedProducts onAddToCart={addToCart} />
        <Story />
        <BestsellerCarousel onAddToCart={addToCart} />
        <Newsletter />
      </main>

      <Footer />

      <CartSidebar
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onInc={incQty}
        onDec={decQty}
        onRemove={removeItem}
      />

      {/* Fly-to-cart flyers */}
      <AnimatePresence>
        {flyers.map((flyer) => (
          <motion.div
            key={flyer.id}
            initial={{ x: flyer.start.x, y: flyer.start.y, scale: 1, opacity: 1 }}
            animate={{
              x: flyer.end.x,
              y: flyer.end.y,
              scale: 0.25,
              opacity: 0.85,
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onAnimationComplete={() => handleFlyComplete(flyer.id)}
            style={{
              background: flyer.gradient,
              backgroundImage: flyer.image ? `url(${flyer.image})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            className="pointer-events-none fixed left-0 top-0 z-[80] h-14 w-14 rounded-full shadow-soft-lg"
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
