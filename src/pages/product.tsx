import { useState, useEffect } from 'react'
import { Link, useLocation } from 'wouter'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Star, ShoppingBag, Minus, Plus, Heart, X, Truck } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ProductCard } from '@/components/product-card'
import { getProductById, products } from '@/lib/products'
import { useCartStore } from '@/lib/cart-store'
import { useLanguage } from '@/lib/language-context'

interface Props {
  params: { id: string }
}

export default function ProductPage({ params }: Props) {
  const { id } = params
  const { t } = useLanguage()
  const [quantity, setQuantity] = useState(1)
  const [showOrderForm, setShowOrderForm] = useState(false)
  const [cartAdded, setCartAdded] = useState(false)
  const addProduct = useCartStore((state) => state.addProduct)
  const toggleWishlist = useCartStore((state) => state.toggleWishlist)
  const isInWishlist = useCartStore((state) => state.isInWishlist)
  const [heartAnimating, setHeartAnimating] = useState(false)
  const [, navigate] = useLocation()

  const product = getProductById(id)
  const inWishlist = product ? isInWishlist(product.id) : false

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!product) {
    return (
      <main className="bg-white min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-serif text-black mb-6">Produit introuvable</h1>
          <Link href="/" className="inline-block px-8 py-3 black-btn text-sm uppercase tracking-wider rounded-sm">
            Retour à l'accueil
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < Math.floor(rating)
            ? 'fill-black text-black'
            : i < rating
            ? 'fill-black/40 text-black'
            : 'fill-gray-200 text-gray-200'
        }`}
      />
    ))
  }

  const handleAddToCart = () => {
    addProduct(product, quantity)
    setCartAdded(true)
    setTimeout(() => setCartAdded(false), 2000)
  }

  const handleToggleWishlist = () => {
    toggleWishlist(product.id)
    setHeartAnimating(true)
    setTimeout(() => setHeartAnimating(false), 400)
  }

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-10 md:py-16">
        {/* Back */}
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-black transition-colors mb-8 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToCollection')}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square bg-gray-50 rounded-lg overflow-hidden black-border-glow">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain p-10"
              />
              {product.badge && (
                <div className="absolute top-4 left-4 badge-bestseller">
                  {product.badge === 'bestseller' ? t('bestSeller') : t('newArrivals')}
                </div>
              )}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            <h1 className="text-3xl md:text-4xl font-serif text-black mb-2 tracking-wide leading-tight">
              {product.name}
            </h1>
            <p className="text-lg text-gray-400 mb-4 font-light">{product.subtitle}</p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex gap-0.5">{renderStars(product.rating)}</div>
              <span className="text-sm text-gray-400">({product.reviews} {t('reviews')})</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-3xl font-bold text-black">{product.price} MAD</span>
              <span className="ml-3 text-xs text-gray-400 border border-gray-200 px-2 py-1 rounded-sm">
                {product.type} · {product.size}
              </span>
            </div>

            {/* Delivery */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6 p-3 bg-gray-50 rounded-lg border border-gray-100">
              <Truck className="w-4 h-4 text-black flex-shrink-0" />
              <span>Livraison rapide partout au Maroc · Paiement à la livraison</span>
            </div>

            {/* Fragrance Notes */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-black mb-3 uppercase tracking-widest">
                {t('fragranceNotes')}
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: t('topNotes'), notes: product.topNotes },
                  { label: t('middleNotes'), notes: product.middleNotes },
                  { label: t('baseNotes'), notes: product.baseNotes },
                ].map((group) => (
                  <div key={group.label} className="bg-gray-50 rounded-lg p-3 black-border-glow">
                    <h4 className="text-[10px] text-black uppercase tracking-wider mb-1.5 font-semibold">
                      {group.label}
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {group.notes.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <p className="text-sm text-gray-500 leading-relaxed">{product.description}</p>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">{t('quantity')}</span>
                <div className="flex items-center border border-gray-200 rounded-sm">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="qty-btn border-0 border-r border-gray-200"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-black text-sm font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="qty-btn border-0 border-l border-gray-200"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold uppercase tracking-wider rounded-sm transition-all duration-300 ${
                    cartAdded ? 'bg-black text-white' : 'border border-black text-black hover:bg-black hover:text-white'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  {cartAdded ? t('addedToCart') : t('addToCart')}
                </button>
                <button
                  onClick={handleToggleWishlist}
                  className={`p-3.5 border rounded-sm transition-all duration-300 ${
                    inWishlist ? 'border-black bg-white' : 'border-gray-200 text-gray-400 hover:border-black hover:text-black'
                  } ${heartAnimating ? 'animate-heart-beat' : ''}`}
                >
                  <Heart className={`w-5 h-5 transition-all duration-300 ${inWishlist ? 'fill-black text-black' : ''}`} />
                </button>
              </div>

              <button
                onClick={() => setShowOrderForm(true)}
                className="w-full py-3.5 black-btn font-semibold uppercase tracking-wider rounded-sm text-sm"
              >
                {t('buyNow')}
              </button>
            </div>

            {/* Disclaimer */}
            <p className="mt-6 text-[10px] text-gray-400 leading-relaxed border-t border-gray-100 pt-4">
              {t('disclaimer')}
            </p>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-serif text-black text-center mb-8 tracking-wide">
              {t('youMayAlsoLike')}
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {relatedProducts.map((p, index) => (
                <ProductCard key={p.id} product={p} index={index} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Order Form Modal */}
      <AnimatePresence>
        {showOrderForm && (
          <OrderFormModal
            product={product}
            quantity={quantity}
            onClose={() => setShowOrderForm(false)}
          />
        )}
      </AnimatePresence>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}

function OrderFormModal({
  product,
  quantity,
  onClose,
}: {
  product: { name: string; price: number }
  quantity: number
  onClose: () => void
}) {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const totalPrice = product.price * quantity
    const deliveryCost = 'Gratuite'

    const message = encodeURIComponent(
      `${t('newOrder')}\n` +
      `${'━'.repeat(30)}\n\n` +
      `${t('orderDetails')}\n` +
      `${t('productInfo')} : ${product.name}\n` +
      `${t('quantityLabel')} : ${quantity}\n` +
      `${t('priceLabel')} : ${totalPrice} MAD\n\n` +
      `${t('customerInfo')}\n` +
      `${t('nameLabel')} : ${formData.fullName}\n` +
      `${t('phoneLabel')} : ${formData.phone}\n` +
      `${t('cityLabel')} : ${formData.city}\n` +
      `${t('addressLabel')} : ${formData.address}\n\n` +
      `${t('orderSummaryLabel')}\n` +
      `${t('subtotalLabel')} : ${totalPrice} MAD\n` +
      `${t('deliveryLabel')} : ${deliveryCost}\n` +
      `${t('totalLabel')} : ${totalPrice} MAD\n` +
      `${t('paymentLabel')} : ${t('codLabel')}\n\n` +
      `${t('thankYouMsg')}`
    )

    window.open(`https://wa.me/212710618485?text=${message}`, '_blank')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        className="bg-white rounded-t-2xl sm:rounded-lg w-full sm:max-w-md shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100">
          <h2 className="text-xl font-serif text-black">{t('buyNow')}</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-black">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Summary */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-semibold text-black">{product.name}</p>
              <p className="text-xs text-gray-400">{t('quantity')} : {quantity}</p>
            </div>
            <p className="text-lg font-bold text-black">{product.price * quantity} MAD</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wider">{t('fullName')} *</label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm text-black text-sm placeholder-gray-300"
              placeholder={t('namePlaceholder')}
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wider">{t('phoneWhatsapp')} *</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm text-black text-sm placeholder-gray-300"
              placeholder="+212 600 000 000"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wider">{t('city')} *</label>
            <input
              type="text"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm text-black text-sm placeholder-gray-300"
              placeholder={t('cityPlaceholder')}
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wider">{t('deliveryAddress')} *</label>
            <textarea
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm text-black text-sm placeholder-gray-300 resize-none"
              rows={2}
              placeholder={t('addressPlaceholder')}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-gray-200 text-black text-sm font-semibold uppercase tracking-wider rounded-sm hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 py-3 black-btn text-sm font-semibold uppercase tracking-wider rounded-sm"
            >
              {t('placeOrder')}
            </button>
          </div>

          <p className="text-[10px] text-gray-400 text-center">{t('orderWhatsApp')}</p>
        </form>
      </motion.div>
    </div>
  )
}
