import { motion } from 'framer-motion'
import { Link } from 'wouter'
import { useLanguage } from '@/lib/language-context'

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white">
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, black 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 text-center py-20">
        {/* Brand label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="text-xs tracking-[0.4em] text-gray-400 uppercase font-light">
            {t('luxuryFragrances')}
          </span>
        </motion.div>

        {/* Main bottle image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mb-8"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative mx-auto w-44 h-60 md:w-52 md:h-72"
          >
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/687022041_2012027509383840_3015388878908410391_n-nPsVM5Tin61m90l3DHAQUjUXq8gFdH.jpg"
              alt="AF PARFUM"
              className="w-full h-full object-contain drop-shadow-2xl"
              loading="eager"
            />
          </motion.div>
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-[0.3em] mb-3 text-black"
        >
          AF PARFUM
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-sm md:text-base text-gray-400 font-light tracking-[0.3em] mb-10"
        >
          {t('tagline')}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/men"
            className="inline-block px-10 py-3.5 black-btn font-semibold tracking-widest text-xs uppercase rounded-sm min-w-[160px]"
          >
            {t('men')}
          </Link>
          <Link
            href="/women"
            className="inline-block px-10 py-3.5 border border-black text-black font-semibold tracking-widest text-xs uppercase rounded-sm hover:bg-black hover:text-white transition-all duration-300 min-w-[160px]"
          >
            {t('women')}
          </Link>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-xs text-gray-400 tracking-wider"
        >
          <span>✓ Livraison rapide</span>
          <span>✓ Paiement à la livraison</span>
          <span>✓ Qualité garantie</span>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-9 border border-black/20 rounded-full flex items-start justify-center p-1.5"
          >
            <div className="w-1 h-2 bg-black/30 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
