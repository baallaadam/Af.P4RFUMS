import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'wouter'
import { ArrowLeft, Check, ShoppingBag, X } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { bundles, products } from '@/lib/products'
import type { Bundle, Product } from '@/lib/products'
import { useCartStore } from '@/lib/cart-store'
import { useLanguage } from '@/lib/language-context'

export default function OffersPage() {
  const { t } = useLanguage()
  const [selectedBundle, setSelectedBundle] = useState<Bundle | null>(null)
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([])
  const [bundleCategory, setBundleCategory] = useState<'men' | 'women' | 'all'>('all')
  const addBundle = useCartStore((state) => state.addBundle)
  const [bundleAdded, setBundleAdded] = useState(false)
  const [location] = useLocation()

  // Auto-select bundle from URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const bundleId = params.get('bundle')
    if (bundleId) {
      const found = bundles.find(b => b.id === bundleId)
      if (found) {
        setSelectedBundle(found)
        setSelectedProducts([])
      }
    }
  }, [])

  const availableProducts = selectedBundle
    ? products.filter(p => p.category === selectedBundle.category)
    : []

  const toggleProduct = (product: Product) => {
    if (!selectedBundle) return
    const isSelected = selectedProducts.some(p => p.id === product.id)
    if (isSelected) {
      setSelectedProducts(prev => prev.filter(p => p.id !== product.id))
    } else if (selectedProducts.length < selectedBundle.count) {
      setSelectedProducts(prev => [...prev, product])
    }
  }

  const handleAddBundle = () => {
    if (!selectedBundle || selectedProducts.length !== selectedBundle.count) return
    addBundle(selectedBundle, selectedProducts)
    setBundleAdded(true)
    setTimeout(() => {
      setBundleAdded(false)
      setSelectedBundle(null)
      setSelectedProducts([])
    }, 2000)
  }

  const menBundles = bundles.filter(b => b.category === 'men')
  const womenBundles = bundles.filter(b => b.category === 'women')

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-10 md:py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-xs tracking-[0.35em] text-gray-400 uppercase mb-3 block">
            {t('exclusiveOffers')}
          </span>
          <h1 className="text-3xl md:text-4xl font-serif tracking-wide text-black mb-4">
            {t('bundleAndSave')}
          </h1>
          <div className="section-divider" />
          <p className="text-gray-400 mt-5 max-w-md mx-auto text-sm">
            {t('bundleDesc')}
          </p>
        </motion.div>

        {/* Bundle Picker Modal */}
        <AnimatePresence>
          {selectedBundle && (
            <motion.div
              key="picker"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            >
              <div className="bg-white w-full sm:max-w-2xl rounded-t-2xl sm:rounded-lg max-h-[90vh] flex flex-col shadow-2xl">
                {/* Modal Header */}
                <div className="flex justify-between items-start p-6 border-b border-gray-100 flex-shrink-0">
                  <div>
                    <h2 className="text-xl font-serif text-black">{selectedBundle.name}</h2>
                    <p className="text-sm text-gray-400 mt-1">
                      {t('selectCount')} {selectedBundle.count} {t('fragrances')} ·{' '}
                      {selectedProducts.length}/{selectedBundle.count} {t('selected2')}
                    </p>
                  </div>
                  <button onClick={() => { setSelectedBundle(null); setSelectedProducts([]) }} className="p-2 text-gray-400 hover:text-black">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Progress bar */}
                <div className="px-6 py-3 border-b border-gray-50 flex-shrink-0">
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-black rounded-full"
                      animate={{ width: `${(selectedProducts.length / selectedBundle.count) * 100}%` }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    />
                  </div>
                </div>

                {/* Product List */}
                <div className="flex-1 overflow-y-auto p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {availableProducts.map((product) => {
                      const isSelected = selectedProducts.some(p => p.id === product.id)
                      const isDisabled = !isSelected && selectedProducts.length >= selectedBundle.count
                      return (
                        <button
                          key={product.id}
                          onClick={() => toggleProduct(product)}
                          disabled={isDisabled}
                          className={`relative text-left border rounded-lg p-3 transition-all duration-200 ${
                            isSelected
                              ? 'border-black bg-black/5 scale-[0.98]'
                              : isDisabled
                              ? 'border-gray-100 opacity-40 cursor-not-allowed'
                              : 'border-gray-200 hover:border-gray-400'
                          }`}
                        >
                          {isSelected && (
                            <div className="absolute top-2 right-2 w-5 h-5 bg-black rounded-full flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          )}
                          <div className="aspect-square bg-gray-50 rounded mb-2 overflow-hidden">
                            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-2" />
                          </div>
                          <p className="text-xs font-semibold text-black leading-tight truncate">{product.name}</p>
                          <p className="text-[10px] text-gray-400 mt-0.5 truncate">{product.subtitle}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-6 border-t border-gray-100 flex-shrink-0">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-500">{t('total')}</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-black">{selectedBundle.price} MAD</span>
                        <span className="text-sm text-gray-400 line-through">{selectedBundle.originalPrice} MAD</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">{t('savings')}</p>
                      <p className="text-lg font-bold text-black">-{selectedBundle.originalPrice - selectedBundle.price} MAD</p>
                    </div>
                  </div>
                  <button
                    onClick={handleAddBundle}
                    disabled={selectedProducts.length !== selectedBundle.count}
                    className={`w-full py-4 font-semibold uppercase tracking-wider text-sm rounded-sm flex items-center justify-center gap-2 transition-all ${
                      selectedProducts.length === selectedBundle.count
                        ? bundleAdded ? 'bg-green-600 text-white' : 'black-btn'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {bundleAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        {t('addedToCart')}
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        {t('addBundleToCart')}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bundles Grid */}
        <div className="space-y-16">
          {/* Men's Bundles */}
          <div>
            <h2 className="text-2xl font-serif text-black text-center mb-8 tracking-wide">
              {t('mensBundles')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {menBundles.map((bundle, index) => (
                <BundleCard key={bundle.id} bundle={bundle} index={index} onSelect={() => { setSelectedBundle(bundle); setSelectedProducts([]) }} t={t} />
              ))}
            </div>
          </div>

          {/* Women's Bundles */}
          <div>
            <h2 className="text-2xl font-serif text-black text-center mb-8 tracking-wide">
              {t('womensBundles')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {womenBundles.map((bundle, index) => (
                <BundleCard key={bundle.id} bundle={bundle} index={index} onSelect={() => { setSelectedBundle(bundle); setSelectedProducts([]) }} t={t} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}

function BundleCard({ bundle, index, onSelect, t }: {
  bundle: Bundle;
  index: number;
  onSelect: () => void;
  t: (key: string) => string;
}) {
  const savings = bundle.originalPrice - bundle.price
  const pct = Math.round((savings / bundle.originalPrice) * 100)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-lg p-6 black-border-glow text-center hover:scale-[1.02] transition-transform relative"
    >
      {bundle.badge && (
        <div className="absolute top-3 right-3 px-2.5 py-1 bg-black text-white text-[10px] font-bold uppercase rounded-sm">
          {bundle.badge === 'best-deal' ? 'Best Deal' : 'Luxury'}
        </div>
      )}
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 border border-gray-100 mb-4 text-xl">
        {bundle.count === 3 ? '🎁' : bundle.count <= 4 ? '✨' : '👑'}
      </div>
      <div className="inline-flex items-center px-2.5 py-1 bg-gray-100 rounded-full mb-3">
        <span className="text-xs font-bold text-black">-{pct}%</span>
      </div>
      <h3 className="text-xl font-serif text-black mb-2">{bundle.name}</h3>
      <p className="text-xs text-gray-400 mb-4 leading-relaxed">{bundle.description}</p>
      <div className="mb-1">
        <span className="text-3xl font-bold text-black">{bundle.price} MAD</span>
        <span className="text-sm text-gray-400 line-through ml-2">{bundle.originalPrice} MAD</span>
      </div>
      <p className="text-xs text-gray-500 mb-5">{t('savings')} : {savings} MAD</p>
      <button
        onClick={onSelect}
        className="w-full py-3 black-btn text-xs uppercase tracking-widest font-semibold rounded-sm"
      >
        {t('selectFragrances')}
      </button>
    </motion.div>
  )
}
