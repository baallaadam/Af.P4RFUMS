import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Truck, Lock, CheckCircle, MessageCircle } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { useCartStore } from '@/lib/cart-store'
import { useLanguage } from '@/lib/language-context'

export default function CheckoutPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderRef] = useState(() => 'AFP-' + Math.random().toString(36).substring(2, 8).toUpperCase())
  const { items, getTotal, clearCart } = useCartStore()
  const { t } = useLanguage()
  const [, navigate] = useLocation()

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  if (items.length === 0 && !orderComplete) {
    return (
      <main className="bg-white min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-serif text-black mb-4">{t('cartEmpty')}</h1>
          <Link href="/" className="text-black hover:underline text-sm">{t('continueShopping')}</Link>
        </div>
        <Footer />
      </main>
    )
  }

  const total = getTotal()

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Champ requis'
    if (!formData.phone.trim()) newErrors.phone = 'Champ requis'
    if (!formData.city.trim()) newErrors.city = 'Champ requis'
    if (!formData.address.trim()) newErrors.address = 'Champ requis'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    // Build clean premium WhatsApp message
    const sep = '━━━━━━━━━━━━━━━'
    let productLines = ''
    items.forEach((item) => {
      if (item.type === 'product') {
        productLines += `• ${item.product.name}\n`
        productLines += `  ×${item.quantity} — ${item.product.price * item.quantity} MAD\n\n`
      } else {
        productLines += `• ${item.bundle.name}\n`
        productLines += `  ×${item.quantity} — ${item.bundle.price * item.quantity} MAD\n`
        if (item.selectedProducts.length > 0) {
          productLines += `  (${item.selectedProducts.map(p => p.name).join(', ')})\n`
        }
        productLines += '\n'
      }
    })

    const message = encodeURIComponent(
      `✨ AF PARFUM — Nouvelle Commande\n\n` +
      `${sep}\n` +
      `🧾 Commande : ${orderRef}\n` +
      `💳 Paiement : À la livraison (COD)\n\n` +
      `📦 Produits\n` +
      `${sep}\n\n` +
      productLines +
      `${sep}\n` +
      `💰 Résumé\n\n` +
      `Sous-total : ${total} MAD\n` +
      `Livraison : Gratuite\n\n` +
      `⭐ Total : ${total} MAD\n\n` +
      `${sep}\n` +
      `👤 Client\n\n` +
      `Nom : ${formData.fullName}\n` +
      `Téléphone : ${formData.phone}\n` +
      `Ville : ${formData.city}\n` +
      `Adresse : ${formData.address}\n\n` +
      `${sep}\n` +
      `Merci pour votre confiance ✨\n` +
      `AF PARFUM confirmera votre commande rapidement.`
    )

    window.open(`https://wa.me/212710618485?text=${message}`, '_blank')

    clearCart()
    setOrderComplete(true)
    setIsSubmitting(false)
  }

  if (orderComplete) {
    return (
      <main className="bg-white min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-lg mx-auto"
          >
            {/* Success card */}
            <div className="bg-white border border-gray-100 rounded-2xl p-8 md:p-12 text-center shadow-sm">
              {/* Animated checkmark */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-black flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-10 h-10 text-white" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-3">
                  {t('orderConfirmation')}
                </p>
                <h1 className="text-3xl font-serif text-black mb-2">{t('orderSent')}</h1>
                <p className="text-sm text-gray-400 mb-1">{t('thankYou')}</p>
                <p className="text-xs text-gray-300 mb-6">
                  {t('orderRef')} : <span className="font-mono text-black">{orderRef}</span>
                </p>

                <div className="bg-gray-50 rounded-xl p-5 mb-6 text-left">
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">
                    {t('orderSentDesc')}
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {t('orderSentDesc2')}
                  </p>
                </div>

                <p className="text-xs text-gray-400 mb-8">
                  {t('estimatedDelivery')}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="https://wa.me/212710618485"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white text-sm font-semibold uppercase tracking-wider rounded-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t('contactWhatsApp')}
                  </a>
                  <Link
                    href="/"
                    className="flex items-center justify-center px-6 py-3 border border-black text-black text-sm font-semibold uppercase tracking-wider rounded-sm hover:bg-black hover:text-white transition-all"
                  >
                    {t('continueShopping2')}
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-10 md:py-16">
        {/* Back */}
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-black transition-colors mb-8 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToCart')}
        </Link>

        <h1 className="text-3xl md:text-4xl font-serif text-black mb-8 tracking-wide">
          {t('checkout2')}
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Info */}
              <div className="bg-gray-50 rounded-lg p-6 black-border-glow">
                <h2 className="text-lg font-serif text-black mb-5 tracking-wide">
                  {t('yourInformation')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wider">
                      {t('fullName')} *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 bg-white border rounded-sm text-black text-sm placeholder-gray-300 ${
                        errors.fullName ? 'border-red-300' : 'border-gray-200'
                      }`}
                      placeholder={t('namePlaceholder')}
                    />
                    {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wider">
                      {t('phoneWhatsapp')} *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 bg-white border rounded-sm text-black text-sm placeholder-gray-300 ${
                        errors.phone ? 'border-red-300' : 'border-gray-200'
                      }`}
                      placeholder="+212 600 000 000"
                    />
                    {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wider">
                      {t('city')} *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 bg-white border rounded-sm text-black text-sm placeholder-gray-300 ${
                        errors.city ? 'border-red-300' : 'border-gray-200'
                      }`}
                      placeholder={t('cityPlaceholder')}
                    />
                    {errors.city && <p className="text-xs text-red-400 mt-1">{errors.city}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wider">
                      {t('deliveryAddress')} *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className={`w-full px-4 py-3 bg-white border rounded-sm text-black text-sm placeholder-gray-300 resize-none ${
                        errors.address ? 'border-red-300' : 'border-gray-200'
                      }`}
                      placeholder={t('addressPlaceholder')}
                    />
                    {errors.address && <p className="text-xs text-red-400 mt-1">{errors.address}</p>}
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-gray-50 rounded-lg p-6 black-border-glow">
                <h2 className="text-lg font-serif text-black mb-5 tracking-wide">
                  {t('paymentMethod')}
                </h2>
                <div className="flex items-center gap-4 p-4 rounded-lg border-2 border-black bg-white">
                  <div className="w-10 h-10 flex items-center justify-center bg-black rounded-full flex-shrink-0">
                    <Truck className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-black">{t('cashOnDelivery')}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{t('payOnReceive')}</p>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 black-border-glow sticky top-4">
                <h2 className="text-lg font-serif text-black mb-5 tracking-wide">
                  {t('orderSummary')}
                </h2>

                {/* Items */}
                <div className="space-y-3 mb-5 max-h-64 overflow-y-auto">
                  {items.map((item, index) => (
                    <div key={index} className="flex gap-3 items-start">
                      <div className="w-12 h-12 bg-white rounded border border-gray-100 flex-shrink-0 overflow-hidden">
                        {item.type === 'product' ? (
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-contain p-1"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-black text-xs font-bold">
                            {item.bundle.count}×
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-black font-medium leading-snug truncate">
                          {item.type === 'product' ? item.product.name : item.bundle.name}
                        </p>
                        <p className="text-[10px] text-gray-400">×{item.quantity}</p>
                      </div>
                      <p className="text-xs font-semibold text-black flex-shrink-0">
                        {item.type === 'product'
                          ? item.product.price * item.quantity
                          : item.bundle.price * item.quantity} MAD
                      </p>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-2 mb-5 border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{t('subtotal')}</span>
                    <span>{total} MAD</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{t('shipping')}</span>
                    <span className="font-semibold text-black">{t('free')}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-black">
                      <span className="font-semibold text-sm">{t('total')}</span>
                      <span className="text-xl font-bold">{total} MAD</span>
                    </div>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 font-semibold uppercase tracking-wider text-sm rounded-sm transition-all duration-300 ${
                    isSubmitting
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'black-btn'
                  }`}
                >
                  {isSubmitting ? t('processing') : t('placeOrder')}
                </button>

                {/* Security */}
                <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-gray-400">
                  <Lock className="w-3 h-3" />
                  <span>{t('secureOrder')}</span>
                </div>
                <p className="text-[10px] text-gray-400 text-center mt-2 leading-relaxed">
                  {t('orderWhatsApp')}
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
