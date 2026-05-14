import { motion } from 'framer-motion'
import { Link } from 'wouter'
import { useLanguage } from '@/lib/language-context'

export function PromoBanner() {
  const { t } = useLanguage()

  return (
    <section className="py-24 relative overflow-hidden bg-black">
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)',
          backgroundSize: '10px 10px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs tracking-[0.4em] text-gray-500 uppercase mb-4 block">
            AF PARFUM
          </span>
          <h2 className="text-3xl md:text-5xl font-serif tracking-wide mb-4 text-white leading-tight">
            {t('exclusiveFragrance')}
          </h2>
          <p className="text-gray-400 mb-10 max-w-md mx-auto text-sm font-light tracking-wide">
            {t('craftedForElegance')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/offers"
              className="inline-block px-10 py-3.5 bg-white text-black font-semibold tracking-widest text-xs uppercase rounded-sm transition-all duration-300 hover:bg-gray-100"
            >
              {t('viewAllOffers')}
            </Link>
            <a
              href="https://wa.me/212710618485"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-3.5 border border-white/30 text-white font-semibold tracking-widest text-xs uppercase rounded-sm transition-all duration-300 hover:border-white hover:bg-white/10"
            >
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
