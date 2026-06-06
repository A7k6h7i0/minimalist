import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { products } from '../data/products'

interface SearchOverlayProps {
  open: boolean
  onClose: () => void
}

export default function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      setQuery('')
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const results = query.trim()
    ? products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    : []

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-white safe-top safe-bottom overflow-y-auto"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-8">
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <p className="text-xs tracking-[0.2em] uppercase text-savoy-gray">Search</p>
              <button
                onClick={onClose}
                aria-label="Close search"
                className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative border-b border-savoy-border pb-3">
              <Search
                size={20}
                className="absolute left-0 top-1/2 -translate-y-1/2 text-savoy-gray"
                strokeWidth={1.5}
              />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-8 pr-2 text-base sm:text-lg md:text-xl outline-none bg-transparent placeholder:text-savoy-muted min-h-[44px]"
              />
            </div>

            {query.trim() === '' && (
              <div className="mt-6 sm:mt-8">
                <p className="text-xs tracking-[0.2em] uppercase text-savoy-gray mb-3 sm:mb-4">
                  Suggested Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Lamp', 'Backpack', 'Clock', 'Chair'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="text-sm border border-savoy-border px-4 py-2.5 min-h-[40px] hover:border-savoy-black transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {query.trim() !== '' && (
              <div className="mt-6 sm:mt-8">
                <p className="text-xs text-savoy-gray mb-3 sm:mb-4">
                  {results.length > 0
                    ? `${results.length} result${results.length > 1 ? 's' : ''} found`
                    : 'No products found.'}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {results.map((product) => (
                    <motion.a
                      key={product.id}
                      href="#shop"
                      onClick={onClose}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="group"
                    >
                      <div className="aspect-square bg-savoy-light overflow-hidden mb-2">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <p className="text-xs sm:text-sm line-clamp-2">{product.name}</p>
                      <p className="text-xs text-savoy-gray">${product.price.toFixed(2)}</p>
                    </motion.a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
