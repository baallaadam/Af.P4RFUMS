import { motion } from 'framer-motion'
import { Link } from 'wouter'
import { Heart } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ProductCard } from '@/components/product-card'
import { useCartStore } from '@/lib/cart-store'
import { products } from '@/lib/products'
import { useLanguage } from '@/lib/language-context'

export default function FavoritesPage() {
  const { t } = useLanguage()
  const wishlist = useCartStore((state) => state.wishlist)
  const favoriteProducts = products.filter(p => wishlist.includes(p.id))

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-10 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-serif text-black mb-8 tracking-wide">
            {t('myFavorites')}
          </h1>

          {favoriteProducts.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center mx-auto mb-6">
                <Heart className="w-7 h-7 text-gray-300" />
              </div>
              <h2 className="text-2xl font-serif text-black mb-3">{t('favoritesEmpty')}</h2>
              <p className="text-gray-400 mb-8 text-sm max-w-xs mx-auto">{t('favoritesEmptyDesc')}</p>
              <Link
                href="/"
                className="inline-block px-10 py-3.5 black-btn text-xs font-semibold uppercase tracking-widest rounded-sm"
              >
                {t('exploreCollection')}
              </Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-400 mb-8">
                {favoriteProducts.length} article{favoriteProducts.length > 1 ? 's' : ''}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {favoriteProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
