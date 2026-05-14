import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ProductCard } from '@/components/product-card'
import { BundlesSection } from '@/components/bundles-section'
import { products, bundles } from '@/lib/products'
import { useLanguage } from '@/lib/language-context'
import { Link } from 'wouter'

export default function MenPage() {
  const { t } = useLanguage()
  const menProducts = products.filter(p => p.category === 'men')

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-12 pb-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs tracking-[0.35em] text-gray-400 uppercase mb-3 block">
              {t('forHim')}
            </span>
            <h1 className="text-4xl md:text-5xl font-serif tracking-wide text-black mb-4">
              {t('mensCollection')}
            </h1>
            <div className="section-divider" />
            <p className="text-gray-500 mt-5 max-w-md mx-auto text-sm">
              Fragrances authentiques, audacieuses et raffinées pour l'homme moderne.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {menProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Men Bundles */}
      <div className="py-8 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center mb-8">
          <h2 className="text-2xl font-serif text-black tracking-wide">{t('mensBundles')}</h2>
          <p className="text-sm text-gray-400 mt-2">{t('bundleDesc')}</p>
        </div>
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {bundles.filter(b => b.category === 'men').map((bundle, index) => (
              <motion.div
                key={bundle.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={`/offers?bundle=${bundle.id}`}>
                  <div className="bg-white rounded-lg p-5 black-border-glow text-center hover:scale-[1.02] transition-transform">
                    <h3 className="text-lg font-serif text-black mb-2">{bundle.name}</h3>
                    <p className="text-xs text-gray-400 mb-3">{bundle.description}</p>
                    <div className="mb-3">
                      <span className="text-2xl font-bold">{bundle.price} MAD</span>
                      <span className="text-sm text-gray-400 line-through ml-2">{bundle.originalPrice} MAD</span>
                    </div>
                    <button className="w-full py-2.5 black-btn text-xs uppercase tracking-widest font-semibold rounded-sm">
                      {t('selectFragrances')}
                    </button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
