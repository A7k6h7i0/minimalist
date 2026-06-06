import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import type { Product } from '../data/products'

interface ProductCardProps {
  product: Product
  index: number
  onAddToCart: (product: Product) => void
}

export default function ProductCard({ product, index, onAddToCart }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const [liked, setLiked] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group w-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden bg-savoy-light aspect-[3/4] mb-2 sm:mb-3 lg:mb-4">
        <motion.img
          src={hovered && product.hoverImage ? product.hoverImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />

        {product.badge && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-savoy-black text-white text-[9px] sm:text-[10px] tracking-widest uppercase px-2 sm:px-2.5 py-0.5 sm:py-1">
            {product.badge}
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-2 sm:p-3 flex gap-1.5 sm:gap-2 opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 bg-white/95 text-savoy-black text-[10px] sm:text-xs tracking-widest uppercase py-2.5 sm:py-3 hover:bg-savoy-black hover:text-white transition-colors flex items-center justify-center gap-1.5 sm:gap-2 min-h-[40px] sm:min-h-[44px]"
          >
            <ShoppingBag size={13} />
            <span className="hidden min-[400px]:inline">Add to Cart</span>
            <span className="min-[400px]:hidden">Add</span>
          </button>
          <button
            onClick={() => setLiked(!liked)}
            className={`w-10 sm:w-11 flex items-center justify-center bg-white/95 transition-colors min-h-[40px] sm:min-h-[44px] ${
              liked ? 'text-red-500' : 'text-savoy-black hover:text-red-500'
            }`}
            aria-label="Add to wishlist"
          >
            <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="text-center px-0.5">
        <h3 className="text-xs sm:text-sm tracking-wide mb-0.5 sm:mb-1 line-clamp-2 group-hover:text-savoy-gray transition-colors">
          {product.name}
        </h3>
        <p className="text-xs sm:text-sm text-savoy-gray">${product.price.toFixed(2)}</p>
      </div>
    </motion.article>
  )
}
