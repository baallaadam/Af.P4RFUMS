import { Link } from 'wouter'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag, Lock } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { useCartStore } from '@/lib/cart-store'
import { useLanguage } from '@/lib/language-context'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore()
  const { t } = useLanguage()
  const total = getTotal()

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-10 md:py-16">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-black transition-colors mb-8 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('continueShopping')}
        </Link>

        <h1 className="text-3xl md:text-4xl font-serif text-black mb-8 tracking-wide">
          {t('yourCart')}
        </h1>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24"
          >
            <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-6" />
            <h2 className="text-2xl font-serif text-black mb-3">{t('cartEmpty')}</h2>
            <p className="text-gray-400 mb-8 text-sm max-w-xs mx-auto">{t('cartEmptyDesc')}</p>
            <Link
              href="/"
              className="inline-block px-10 py-3.5 black-btn text-xs font-semibold uppercase tracking-widest rounded-sm"
            >
              {t('shopNowBtn')}
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.06 }}
                    className="bg-gray-50 rounded-lg p-4 md:p-5 black-border-glow"
                  >
                    {item.type === 'product' ? (
                      <div className="flex gap-4">
                        <Link href={`/product/${item.product.id}`} className="flex-shrink-0">
                          <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-lg overflow-hidden border border-gray-100">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-full h-full object-contain p-2"
                            />
                          </div>
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link href={`/product/${item.product.id}`}>
                            <h3 className="text-base font-serif text-black mb-0.5 truncate hover:underline">
                              {item.product.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-gray-400 mb-1">{item.product.subtitle}</p>
                          <p className="text-xs text-gray-400 mb-3">{item.product.type} · {item.product.size}</p>
                          <p className="text-base font-bold text-black">{item.product.price} MAD</p>
                        </div>
                        <div className="flex flex-col items-end justify-between flex-shrink-0">
                          <button
                            onClick={() => removeItem(index)}
                            className="p-1.5 text-gray-300 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div>
                            <div className="flex items-center border border-gray-200 rounded-sm">
                              <button
                                onClick={() => updateQuantity(index, item.quantity - 1)}
                                className="w-8 h-8 flex items-center justify-center text-black hover:bg-gray-100 transition-colors text-sm"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-sm text-black font-medium">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(index, item.quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center text-black hover:bg-gray-100 transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="text-xs text-gray-400 text-right mt-1">
                              = {item.product.price * item.quantity} MAD
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-base font-serif text-black">{item.bundle.name}</h3>
                            <p className="text-xs text-gray-400">{item.bundle.count} {t('perfumesBundle')}</p>
                          </div>
                          <button
                            onClick={() => removeItem(index)}
                            className="p-1.5 text-gray-300 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex gap-2 flex-wrap mb-4">
                          {item.selectedProducts.map((product) => (
                            <div key={product.id} className="w-12 h-12 bg-white rounded border border-gray-100 overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-contain p-1"
                              />
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-base font-bold text-black">{item.bundle.price} MAD</p>
                          <div className="flex items-center border border-gray-200 rounded-sm">
                            <button
                              onClick={() => updateQuantity(index, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center text-black hover:bg-gray-100 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm text-black font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(index, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center text-black hover:bg-gray-100 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              <button
                onClick={clearCart}
                className="text-xs text-gray-400 hover:text-red-400 transition-colors mt-2"
              >
                {t('clearCart')}
              </button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 black-border-glow sticky top-4">
                <h2 className="text-lg font-serif text-black mb-6 tracking-wide">
                  {t('orderSummary')}
                </h2>

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{t('subtotal')}</span>
                    <span>{total} MAD</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{t('shipping')}</span>
                    <span className="text-black font-semibold">{t('free')}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 mt-3">
                    <div className="flex justify-between text-black">
                      <span className="font-semibold">{t('total')}</span>
                      <span className="text-xl font-bold">{total} MAD</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full py-4 black-btn font-semibold uppercase tracking-widest text-xs rounded-sm text-center mb-4"
                >
                  {t('proceedCheckout')}
                </Link>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                  <Lock className="w-3.5 h-3.5" />
                  <span>{t('secureCheckout')}</span>
                </div>

                <p className="text-[10px] text-gray-400 text-center mt-3 leading-relaxed">
                  {t('orderWhatsApp')}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
