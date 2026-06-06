import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { announcements } from '../data/products'

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % announcements.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bg-savoy-black text-white text-center">
      <div className="relative min-h-10 flex items-center justify-center overflow-hidden px-3 sm:px-6 py-2">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="text-[11px] xs:text-xs sm:text-sm tracking-wide leading-snug max-w-[95vw] sm:max-w-none"
          >
            {announcements[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
