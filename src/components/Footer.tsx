import { motion } from 'framer-motion'
import { Instagram, Facebook, Twitter } from 'lucide-react'

const footerLinks = {
  Shop: ['New Arrivals', 'Best Sellers', 'Sale', 'Gift Cards'],
  Help: ['Shipping', 'Returns', 'FAQ', 'Contact'],
  About: ['Our Story', 'Sustainability', 'Careers', 'Press'],
}

export default function Footer() {
  return (
    <footer className="bg-savoy-light border-t border-savoy-border safe-bottom">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="xs:col-span-2 md:col-span-1"
          >
            <h3 className="text-lg sm:text-xl font-semibold tracking-[0.15em] uppercase mb-3 sm:mb-4">
              Savoy
            </h3>
            <p className="text-sm text-savoy-gray leading-relaxed max-w-xs">
              A modern minimalist shop designed to put your products in focus. Nordic made,
              crafted for simplicity.
            </p>
          </motion.div>

          {Object.entries(footerLinks).map(([title, links], colIndex) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: colIndex * 0.1 }}
            >
              <h4 className="text-xs tracking-[0.2em] uppercase mb-3 sm:mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-savoy-gray hover:text-savoy-black transition-colors inline-block py-0.5 min-h-[32px] leading-8"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="relative h-40 xs:h-48 sm:h-64 lg:h-80 overflow-hidden mb-8 sm:mb-12 rounded-sm">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&h=500&q=80"
            srcSet="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=640&h=400&q=80 640w, https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1024&h=500&q=80 1024w, https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&h=500&q=80 1400w"
            sizes="100vw"
            alt="Minimalist interior"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white text-base sm:text-lg md:text-2xl font-light tracking-wide text-center px-4"
            >
              Designed for simplicity
            </motion.p>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-6 sm:pt-8 border-t border-savoy-border text-center sm:text-left">
          <p className="text-xs text-savoy-gray">
            &copy; {new Date().getFullYear()} Savoy. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ y: -2 }}
                className="text-savoy-gray hover:text-savoy-black transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <Icon size={18} strokeWidth={1.5} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
