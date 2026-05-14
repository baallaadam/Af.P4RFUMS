import { motion } from 'framer-motion'
import { Link } from 'wouter'
import { Gift, Sparkles, Crown } from 'lucide-react'
import { bundles } from '@/lib/products'
import { useLanguage } from '@/lib/language-context'

export function BundlesSection() {
  const { t } = useLanguage()
  const menBundles = bundles.filter(b => b.category === 'men')
  const womenBundles = bundles.filter(b => b.category === 'women')

  const getIcon = (count: number) => {
    if (count >= 6) return <Crown className="w-7 h-7 text-black" />
    if (count >= 4) return <Sparkles className="w-7 h-7 text-black" />
    return <Gift className="w-7 h-7 text-black" />
  }

  const BundleCard = ({ bundle, index }: { bundle: typeof bundles[0]; index: number }) => {
    const savingsAmt = bundle.originalPrice - bundle.price
    const savingsPct = Math.round((savingsAmt / bundle.originalPrice) * 100)
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        viewport={{ once: true }}
        className="group"
      >
        <Link href={`/offers?bundle=${bundle.id}`}>
          <div className="relative bg-white rounded-lg p-5 black-border-glow transition-all duration-400 hover:scale-[1.02] hover:shadow-lg h-full flex flex-col">
            {/* Badge */}
            {bundle.badge && (
              <div className="absolute top-3 right-3 px-2.5 py-1 bg-black text-white text-[10px] font-bold uppercase rounded-sm tracking-wide">
                {bundle.badge === 'best-deal' ? 'Best Deal' : 'Luxury'}
              </div>
            )}

            <div className="text-center flex-1 flex flex-col items-center">
              {/* Savings % pill */}
              <div className="mb-3 px-3 py-1 bg-gray-100 rounded-full">
                <span className="text-xs font-bold text-black">-{savingsPct}%</span>
              </div>

              {/* Icon */}
              <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-full bg-gray-50 border border-gray-100">
                {getIcon(bundle.count)}
              </div>

              {/* Name */}
              <h3 className="text-lg font-serif text-black mb-2 tracking-wide leading-snug">
                {bundle.name}
              </h3>

              {/* Description */}
              <p className="text-xs text-gray-400 mb-4 leading-relaxed flex-1">
                {bundle.description}
              </p>

              {/* Price */}
              <div className="mb-1">
                <span className="text-2xl font-bold text-black">{bundle.price} MAD</span>
                <span className="text-sm text-gray-400 line-through ml-2">{bundle.originalPrice} MAD</span>
              </div>

              {/* Savings */}
              <p className="text-xs text-gray-500 mb-4">
                {t('savings')} : {savingsAmt} MAD
              </p>

              {/* Button */}
              <button className="w-full py-3 black-btn text-xs uppercase tracking-widest font-semibold rounded-sm">
                {t('selectFragrances')}
              </button>
            </div>
          </div>
        </Link>
      </motion.div>
    )
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs tracking-[0.35em] text-gray-400 uppercase mb-3 block">
            {t('exclusiveOffers')}
          </span>
          <h2 className="text-3xl md:text-4xl font-serif tracking-wide text-black">
            {t('bundleAndSave')}
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 mt-5 max-w-md mx-auto text-sm">
            {t('bundleDesc')}
          </p>
        </motion.div>

        {/* Men's Bundles */}
        <div className="mb-14">
          <h3 className="text-xl font-serif text-center text-black mb-6 tracking-wide">
            {t('mensBundles')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {menBundles.map((bundle, index) => (
              <BundleCard key={bundle.id} bundle={bundle} index={index} />
            ))}
          </div>
        </div>

        {/* Women's Bundles */}
        <div>
          <h3 className="text-xl font-serif text-center text-black mb-6 tracking-wide">
            {t('womensBundles')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {womenBundles.map((bundle, index) => (
              <BundleCard key={bundle.id} bundle={bundle} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
