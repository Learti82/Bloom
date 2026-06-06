import { motion, AnimatePresence } from 'framer-motion'
import { CloseIcon, PlusIcon, MinusIcon, BagIcon } from './Icons'
import ProductImage from './ProductImage'

export default function CartSidebar({ open, onClose, items, onInc, onDec, onRemove }) {
  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0)
  const totalItems = items.reduce((sum, it) => sum + it.qty, 0)

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-brown/40 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-cream shadow-soft-lg"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-brown/10 px-6 py-5">
              <h2 className="font-serif text-2xl text-brown">
                Your Bag{' '}
                <span className="text-base text-brown-muted">({totalItems})</span>
              </h2>
              <button onClick={onClose} aria-label="Close cart" className="text-brown transition-transform hover:rotate-90">
                <CloseIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-brown-muted">
                  <BagIcon className="mb-4 h-12 w-12 opacity-40" />
                  <p className="font-serif text-xl text-brown">Your bag is empty</p>
                  <p className="mt-2 text-sm">Add a little ritual to get started.</p>
                </div>
              ) : (
                <ul className="space-y-5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4"
                      >
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          gradient={item.gradient}
                          className="h-20 w-20 shrink-0 overflow-hidden rounded-xl shadow-soft"
                        />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-base leading-tight text-brown">{item.name}</h3>
                            <button
                              onClick={() => onRemove(item.id)}
                              className="text-xs uppercase tracking-wider text-brown-muted transition-colors hover:text-brown"
                            >
                              Remove
                            </button>
                          </div>
                          <span className="mt-1 text-sm text-brown-light">${item.price}</span>
                          <div className="mt-auto flex items-center gap-3">
                            <div className="flex items-center gap-3 rounded-full border border-brown/15 px-3 py-1.5">
                              <button onClick={() => onDec(item.id)} aria-label="Decrease" className="text-brown-light hover:text-brown">
                                <MinusIcon className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-5 text-center text-sm">{item.qty}</span>
                              <button onClick={() => onInc(item.id)} aria-label="Increase" className="text-brown-light hover:text-brown">
                                <PlusIcon className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="ml-auto text-sm font-medium text-brown">
                              ${item.price * item.qty}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-brown/10 px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm uppercase tracking-[0.18em] text-brown-light">Subtotal</span>
                  <span className="font-serif text-2xl text-brown">${subtotal}</span>
                </div>
                <p className="mt-1 text-xs text-brown-muted">Shipping & taxes calculated at checkout.</p>
                <button className="mt-5 w-full rounded-full bg-brown py-4 text-sm uppercase tracking-[0.18em] text-cream transition-colors hover:bg-sage-dark">
                  Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
