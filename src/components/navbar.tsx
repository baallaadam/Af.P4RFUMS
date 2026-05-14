import { useState, useEffect } from 'react'
import { Link, useLocation } from 'wouter'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag, Heart, ChevronRight } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import { useLanguage } from '@/lib/language-context'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [location] = useLocation()
  const items = useCartStore((state) => state.items)
  const wishlist = useCartStore((state) => state.wishlist)
  const { lang, setLang, t, isRTL } = useLanguage()

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location])

  // Prevent body scroll when menu open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const itemCount = mounted ? items.reduce((count, item) => count + item.quantity, 0) : 0
  const wishlistCount = mounted ? wishlist.length : 0

  const menuItems = [
    { href: '/men', label: t('men') },
    { href: '/women', label: t('women') },
    { href: '/offers', label: t('offers') },
    { href: '/contact', label: t('contact') },
    { href: '/livraison', label: t('delivery') },
  ]

  const menuVariants = {
    closed: { x: isRTL ? '100%' : '-100%' },
    open: { x: 0 },
  }

  return (
    <>
      {/* Promo Banner */}
      <div className="bg-black text-white text-center py-2 text-xs tracking-widest font-light">
        {t('freeMorocco')}
      </div>

      {/* Navbar */}
      <nav className={`sticky top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-white py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">

          {/* Left: Menu button */}
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 text-black hover:opacity-60 transition-opacity touch-manipulation"
            aria-label={t('menu')}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Center: Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <span className="text-xl md:text-2xl font-serif tracking-[0.25em] text-black font-semibold select-none">
              AF PARFUM
            </span>
          </Link>

          {/* Right: Icons */}
          <div className="flex items-center gap-1">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
              className="hidden sm:flex items-center justify-center w-9 h-9 text-xs font-bold text-black border border-gray-300 rounded-sm hover:border-black transition-all mr-1"
              aria-label="Toggle language"
            >
              {lang === 'fr' ? 'AR' : 'FR'}
            </button>

            {/* Favorites */}
            <Link href="/favorites" className="relative p-2 text-black hover:opacity-60 transition-opacity touch-manipulation">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative p-2 text-black hover:opacity-60 transition-opacity touch-manipulation">
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-black/50 menu-backdrop z-50"
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={menuVariants.closed}
              animate={menuVariants.open}
              exit={menuVariants.closed}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className={`fixed top-0 ${isRTL ? 'right-0' : 'left-0'} h-full w-[300px] max-w-[85vw] bg-white z-50 flex flex-col`}
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center p-6 border-b border-gray-100">
                <span className="text-lg font-serif tracking-[0.2em] text-black">
                  {t('menu')}
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-black hover:opacity-60 transition-opacity"
                  aria-label={t('close')}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Language toggle in menu (mobile) */}
              <div className="px-6 py-4 border-b border-gray-100">
                <button
                  onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
                  className="flex items-center gap-3 text-sm text-gray-500 hover:text-black transition-colors"
                >
                  <span className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-sm text-xs font-bold">
                    {lang === 'fr' ? 'AR' : 'FR'}
                  </span>
                  <span>{lang === 'fr' ? 'عربي' : 'Français'}</span>
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex-1 px-6 py-6 overflow-y-auto">
                <div className="space-y-1">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.06, duration: 0.2 }}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center justify-between py-4 text-black hover:opacity-60 transition-opacity border-b border-gray-50"
                      >
                        <span className="text-lg font-serif tracking-wide">
                          {item.label}
                        </span>
                        <ChevronRight className={`w-4 h-4 text-gray-400 ${isRTL ? 'rotate-180' : ''}`} />
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Secondary links */}
                <div className="mt-8 space-y-3">
                  <Link href="/favorites" className="flex items-center gap-3 text-sm text-gray-500 hover:text-black transition-colors py-2">
                    <Heart className="w-4 h-4" />
                    {t('favorites')}
                    {wishlistCount > 0 && (
                      <span className="ml-auto w-5 h-5 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                  <Link href="/cart" className="flex items-center gap-3 text-sm text-gray-500 hover:text-black transition-colors py-2">
                    <ShoppingBag className="w-4 h-4" />
                    {t('cart')}
                    {itemCount > 0 && (
                      <span className="ml-auto w-5 h-5 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {itemCount}
                      </span>
                    )}
                  </Link>
                </div>
              </nav>

              {/* Drawer Footer */}
              <div className="px-6 py-6 border-t border-gray-100">
                <a
                  href="https://instagram.com/af_p4rfum"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-black transition-colors block"
                >
                  @af_p4rfum
                </a>
                <p className="text-xs text-gray-400 mt-1 font-light">
                  Elegance. Identity. Presence.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
