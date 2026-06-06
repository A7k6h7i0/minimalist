import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react'

interface HeaderProps {
  onSearchOpen: () => void
  onCartOpen: () => void
  cartCount: number
}

const navLinks = ['Shop', 'About', 'Blog', 'Contact']

export default function Header({ onSearchOpen, onCartOpen, cartCount }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 safe-top ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="border-b border-savoy-border">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-10">
          <div className="grid grid-cols-[1fr_auto_1fr] lg:flex lg:items-center lg:justify-between h-14 sm:h-16 lg:h-[72px]">
            <div className="flex items-center lg:hidden">
              <button
                className="p-2 -ml-1 min-w-[44px] min-h-[44px] flex items-center justify-center"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

            <motion.a
              href="#"
              className="text-lg sm:text-xl lg:text-2xl font-semibold tracking-[0.12em] sm:tracking-[0.15em] uppercase justify-self-center lg:justify-self-auto shrink-0"
              whileHover={{ opacity: 0.7 }}
            >
              Savoy
            </motion.a>

            <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
              {navLinks.map((link) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm tracking-wide text-savoy-black hover:text-savoy-gray transition-colors"
                  whileHover={{ y: -1 }}
                >
                  {link}
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-0 sm:gap-1">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onSearchOpen}
                className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-savoy-gray transition-colors"
                aria-label="Search"
              >
                <Search size={20} strokeWidth={1.5} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex p-2.5 min-w-[44px] min-h-[44px] items-center justify-center hover:text-savoy-gray transition-colors"
                aria-label="Account"
              >
                <User size={20} strokeWidth={1.5} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onCartOpen}
                className="relative p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-savoy-gray transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-savoy-black text-white text-[10px] rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden border-b border-savoy-border bg-white"
          >
            <div className="px-4 sm:px-6 py-4 flex flex-col gap-1 max-h-[70vh] overflow-y-auto">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm tracking-wide py-3 min-h-[44px] flex items-center border-b border-savoy-border/50 last:border-0"
                >
                  {link}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                onClick={() => {
                  setMobileOpen(false)
                  onSearchOpen()
                }}
                className="text-sm tracking-wide py-3 min-h-[44px] flex items-center gap-2 text-savoy-gray sm:hidden"
              >
                <Search size={16} />
                Search
              </motion.button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
