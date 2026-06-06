import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, ChevronDown } from 'lucide-react'
import { categories } from '../data/products'

interface SidebarProps {
  activeCategory: string
  onCategoryChange: (category: string) => void
  mobileOpen: boolean
  onMobileToggle: () => void
}

export default function Sidebar({
  activeCategory,
  onCategoryChange,
  mobileOpen,
  onMobileToggle,
}: SidebarProps) {
  return (
    <div className="w-full lg:w-56 shrink-0">
      {/* Mobile: horizontal category pills */}
      <div className="lg:hidden mb-4 -mx-4 sm:-mx-6 px-4 sm:px-6">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`shrink-0 text-xs sm:text-sm px-3.5 sm:px-4 py-2 min-h-[40px] border transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-savoy-black text-white border-savoy-black'
                  : 'border-savoy-border text-savoy-gray hover:border-savoy-black hover:text-savoy-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile filter toggle */}
      <button
        onClick={onMobileToggle}
        className="lg:hidden flex items-center justify-between gap-2 text-sm tracking-wide mb-4 border border-savoy-border px-4 py-3 w-full min-h-[44px]"
        aria-expanded={mobileOpen}
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal size={16} />
          Filter
        </span>
        <ChevronDown
          size={16}
          className={`transition-transform ${mobileOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Desktop sidebar + mobile filter panel */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <SidebarContent
            activeCategory={activeCategory}
            onCategoryChange={onCategoryChange}
            showCategories
          />
        </div>
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden mb-4 border border-savoy-border"
          >
            <div className="p-4">
              <SidebarContent
                activeCategory={activeCategory}
                onCategoryChange={(cat) => {
                  onCategoryChange(cat)
                  onMobileToggle()
                }}
                showCategories={false}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function SidebarContent({
  activeCategory,
  onCategoryChange,
  showCategories,
}: {
  activeCategory: string
  onCategoryChange: (category: string) => void
  showCategories: boolean
}) {
  return (
    <>
      {showCategories && (
        <>
          <h4 className="text-xs tracking-[0.2em] uppercase text-savoy-gray mb-5">
            Categories
          </h4>
          <ul className="space-y-1 mb-8">
            {categories.map((cat, i) => (
              <motion.li
                key={cat}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <button
                  onClick={() => onCategoryChange(cat)}
                  className={`text-sm py-1.5 block w-full text-left transition-colors min-h-[36px] ${
                    activeCategory === cat
                      ? 'text-savoy-black font-medium'
                      : 'text-savoy-gray hover:text-savoy-black'
                  }`}
                >
                  {cat}
                </button>
              </motion.li>
            ))}
          </ul>
        </>
      )}

      <h4 className="text-xs tracking-[0.2em] uppercase text-savoy-gray mb-4 lg:mb-5">
        Filter
      </h4>
      <div className="space-y-4">
        <div>
          <label className="text-xs text-savoy-gray block mb-2">Price Range</label>
          <input
            type="range"
            min="0"
            max="300"
            defaultValue="300"
            className="w-full accent-savoy-black h-8"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['New', 'Sale', 'Popular'].map((tag) => (
            <button
              key={tag}
              className="text-xs border border-savoy-border px-3 py-2 min-h-[36px] hover:border-savoy-black transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
