import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectFade } from 'swiper/modules'
import { motion } from 'framer-motion'
import { heroSlides } from '../data/products'

export default function HeroSlider() {
  return (
    <section className="relative w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="hero-swiper w-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-[50vh] xs:h-[55vh] sm:h-[65vh] lg:h-[80vh] min-h-[260px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden">
              <img
                src={slide.image}
                srcSet={`${slide.image.replace('w=1920', 'w=640')} 640w, ${slide.image.replace('w=1920', 'w=1024')} 1024w, ${slide.image} 1920w`}
                sizes="100vw"
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading={slide.id === 1 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-black/30 sm:bg-black/25" />
              <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6">
                <div className="text-center text-white w-full max-w-3xl">
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light tracking-wide mb-2 sm:mb-3 lg:mb-4 leading-tight"
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="text-xs xs:text-sm sm:text-base lg:text-lg font-light tracking-[0.15em] sm:tracking-widest uppercase opacity-90 mb-5 sm:mb-6 lg:mb-8 px-2"
                  >
                    {slide.subtitle}
                  </motion.h2>
                  <motion.a
                    href="#shop"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-block border border-white px-5 sm:px-8 py-2.5 sm:py-3 text-[10px] xs:text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase hover:bg-white hover:text-savoy-black transition-all duration-300 min-h-[44px] leading-[28px] sm:leading-normal"
                  >
                    {slide.cta}
                  </motion.a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
