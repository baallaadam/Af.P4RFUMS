import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'wouter'
import { Star, Heart, ShoppingBag } from 'lucide-react'
import type { Product } from '@/lib/products'
import { useCartStore } from '@/lib/cart-store'
import { useLanguage } from '@/lib/language-context'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { t } = useLanguage()
  const toggleWishlist = useCartStore((state) => state.toggleWishlist)
  const isInWishlist = useCartStore((state) => state.isInWishlist)
  const addProduct = useCartStore((state) => state.addProduct)
  const [heartAnimating, setHeartAnimating] = useState(false)
  const [cartAdded, setCartAdded] = useState(false)
  const inWishlist = isInWishlist(product.id)

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.id)
    setHeartAnimating(true)
    setTimeout(() => setHeartAnimating(false), 400)
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addProduct(product, 1)
    setCartAdded(true)
    setTimeout(() => setCartAdded(false), 1500)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < Math.floor(rating)
            ? 'fill-black text-black'
            : i < rating
            ? 'fill-black/40 text-black'
            : 'text-gray-200 fill-gray-200'
        }`}
      />
    ))
  }

  const getBadgeLabel = (badge?: string) => {
    if (badge === 'bestseller') return t('bestSeller')
    if (badge === 'new') return t('newArrivals')
    if (badge === 'promo') return 'Promo'
    return ''
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true, margin: '-50px' }}
      className="group product-card-hover"
    >
      <div className="relative bg-white rounded-lg overflow-hidden black-border-glow">
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10 badge-bestseller">
            {getBadgeLabel(product.badge)}
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white border transition-all duration-300 ${
            inWishlist
              ? 'border-black shadow-sm'
              : 'border-gray-200 hover:border-black'
          } ${heartAnimating ? 'animate-heart-beat' : ''}`}
          aria-label={inWishlist ? t('removedFromFavorites') : t('addedToFavorites')}
        >
          <Heart
            className={`w-4 h-4 transition-all duration-300 ${
              inWishlist ? 'fill-black text-black' : 'text-gray-400'
            }`}
          />
        </button>

        {/* Image */}
        <Link href={`/product/${product.id}`}>
          <div className="relative aspect-square bg-gray-50 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>

          {/* Info */}
          <div className="p-4 bg-white">
            <h3 className="text-base font-serif text-black mb-0.5 tracking-wide leading-snug line-clamp-1">
              {product.name}
            </h3>
            <p className="text-xs text-gray-400 mb-2 tracking-wide">{product.subtitle}</p>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex gap-0.5">{renderStars(product.rating)}</div>
              <span className="text-[10px] text-gray-400">({product.reviews})</span>
            </div>

            {/* Price & Type */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-bold text-black">{product.price} MAD</span>
              <span className="text-[10px] text-gray-400 tracking-wide">{product.type}</span>
            </div>
          </div>
        </Link>

        {/* Actions */}
        <div className="px-4 pb-4 flex gap-2">
          <button
            onClick={handleAddToCart}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all duration-300 ${
              cartAdded
                ? 'bg-black text-white'
                : 'border border-black text-black hover:bg-black hover:text-white'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            {cartAdded ? t('addedToCart') : t('addToCart')}
          </button>
        </div>
      </div>
    </motion.div>
  )
}
