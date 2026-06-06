import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { products, type Product } from '../data/products'
import ProductCard from './ProductCard'
import Sidebar from './Sidebar'

interface ProductGridProps {
  onAddToCart: (product: Product) => void
}

const INITIAL_COUNT = 8

export default function ProductGrid({ onAddToCart }: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return products
    return products.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const visible = filtered.slice(0, visibleCount)

  return (
    <section id="shop" className="py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-6 sm:mb-10 lg:mb-14"
        >
          <h2 className="text-xl sm:text-2xl md:text-3xl font-light tracking-wide mb-1 sm:mb-2">
            Shop
          </h2>
          <p className="text-xs sm:text-sm text-savoy-gray tracking-wide">
            Showing {visible.length} of {filtered.length} results
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-12">
          <Sidebar
            activeCategory={activeCategory}
            onCategoryChange={(cat) => {
              setActiveCategory(cat)
              setVisibleCount(INITIAL_COUNT)
            }}
            mobileOpen={sidebarOpen}
            onMobileToggle={() => setSidebarOpen(!sidebarOpen)}
          />

          <div className="flex-1 min-w-0">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-6 sm:gap-x-4 sm:gap-y-8 md:gap-x-6 md:gap-y-10">
              {visible.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>

            {visible.length === 0 && (
              <p className="text-center text-sm text-savoy-gray py-16">
                No products found in this category.
              </p>
            )}

            {visibleCount < filtered.length && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mt-8 sm:mt-12 lg:mt-16"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setVisibleCount((c) => c + 8)}
                  className="border border-savoy-black text-savoy-black text-xs tracking-[0.2em] uppercase px-8 sm:px-10 py-3 sm:py-3.5 hover:bg-savoy-black hover:text-white transition-all duration-300 min-h-[44px] w-full sm:w-auto"
                >
                  Load more
                </motion.button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
