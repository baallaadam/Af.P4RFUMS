import { Link } from 'wouter'
import { Instagram, MessageCircle, Truck, RefreshCw, ShieldCheck } from 'lucide-react'
import { FaFacebook } from 'react-icons/fa'
import { useLanguage } from '@/lib/language-context'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-black">
      {/* Trust strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { icon: <Truck className="w-5 h-5" />, label: 'Livraison rapide', sub: 'Partout au Maroc' },
              { icon: <ShieldCheck className="w-5 h-5" />, label: 'Paiement sécurisé', sub: 'Cash à la livraison' },
              { icon: <RefreshCw className="w-5 h-5" />, label: 'Qualité garantie', sub: 'Satisfaction client' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2">
                <div className="text-white/60">{item.icon}</div>
                <div>
                  <p className="text-white text-xs font-semibold tracking-wide">{item.label}</p>
                  <p className="text-gray-500 text-[10px] mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-serif tracking-[0.25em] text-white mb-4">
              AF PARFUM
            </h2>
            <p className="text-gray-400 mb-5 max-w-xs text-sm leading-relaxed">
              {t('footerDesc')}
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/af_p4rfum"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center border border-white/20 rounded-sm text-gray-400 hover:text-white hover:border-white transition-all duration-200"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/1CpVqrER9K/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center border border-white/20 rounded-sm text-gray-400 hover:text-white hover:border-white transition-all duration-200"
              >
                <FaFacebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/212710618485"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 flex items-center justify-center border border-white/20 rounded-sm text-gray-400 hover:text-white hover:border-white transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-5 tracking-widest uppercase">
              {t('quickLinks')}
            </h3>
            <nav className="space-y-3">
              {[
                { href: '/men', label: t('men') },
                { href: '/women', label: t('women') },
                { href: '/offers', label: t('offers') },
                { href: '/favorites', label: t('favorites') },
                { href: '/cart', label: t('cart') },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Info & Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-5 tracking-widest uppercase">
              {t('contactUs')}
            </h3>
            <div className="space-y-3 mb-6">
              <a
                href="https://wa.me/212710618485"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                +212 710 618 485
              </a>
              <a
                href="https://instagram.com/af_p4rfum"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <Instagram className="w-4 h-4 flex-shrink-0" />
                @af_p4rfum
              </a>
              <a
                href="https://www.facebook.com/share/1CpVqrER9K/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <FaFacebook className="w-4 h-4 flex-shrink-0" />
                AF PARFUM
              </a>
            </div>

            {/* Policy links */}
            <div className="space-y-2">
              {[
                { href: '/livraison', label: t('delivery') },
                { href: '/retours', label: t('returnsPolicy') },
                { href: '/confidentialite', label: t('privacyPolicy') },
                { href: '/conditions', label: t('termsOfUse') },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-gray-500 hover:text-gray-300 transition-colors text-xs"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} AF PARFUM. {t('allRightsReserved')}
          </p>
          <p className="text-xs text-gray-700 text-center max-w-xs leading-relaxed">
            {t('footerDisclaimer')}
          </p>
        </div>
      </div>
    </footer>
  )
}
