import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, Trash2 } from 'lucide-react'
import type { Product } from '../data/products'

interface CartItem extends Product {
  quantity: number
}

interface CartDrawerProps {
  open: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQuantity: (id: number, quantity: number) => void
  onRemove: (id: number) => void
}

export default function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQuantity,
  onRemove,
}: CartDrawerProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/40"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-[70] w-full sm:max-w-md bg-white shadow-2xl flex flex-col safe-top safe-bottom"
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-savoy-border">
              <h2 className="text-sm tracking-[0.2em] uppercase">Cart</h2>
              <button
                onClick={onClose}
                aria-label="Close cart"
                className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
              {items.length === 0 ? (
                <p className="text-sm text-savoy-gray text-center py-12">
                  Your cart is empty.
                </p>
              ) : (
                <ul className="space-y-5 sm:space-y-6">
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex gap-3 sm:gap-4"
                    >
                      <div className="w-16 sm:w-20 h-20 sm:h-24 bg-savoy-light shrink-0 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm mb-1 truncate">{item.name}</h3>
                        <p className="text-xs text-savoy-gray mb-2 sm:mb-3">
                          ${item.price.toFixed(2)}
                        </p>
                        <div className="flex items-center gap-2 sm:gap-3">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-9 h-9 sm:w-7 sm:h-7 border border-savoy-border flex items-center justify-center hover:border-savoy-black"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm w-5 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-9 h-9 sm:w-7 sm:h-7 border border-savoy-border flex items-center justify-center hover:border-savoy-black"
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                          <button
                            onClick={() => onRemove(item.id)}
                            className="ml-auto p-2 text-savoy-gray hover:text-red-500 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-savoy-border px-4 sm:px-6 py-4 sm:py-5">
                <div className="flex justify-between mb-4">
                  <span className="text-sm tracking-wide">Subtotal</span>
                  <span className="text-sm font-medium">${total.toFixed(2)}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full bg-savoy-black text-white text-xs tracking-[0.2em] uppercase py-4 hover:bg-savoy-dark transition-colors min-h-[48px]"
                >
                  Checkout
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
