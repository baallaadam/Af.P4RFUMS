import { motion } from 'framer-motion'
import { Truck, Clock, MapPin, Phone, Package, CheckCircle } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { useLanguage } from '@/lib/language-context'

export default function LivraisonPage() {
  const { t } = useLanguage()

  const sections = [
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Zones de livraison',
      content: [
        'Livraison disponible dans tout le Maroc',
        'Agadir et région : livraison gratuite en 24h',
        'Casablanca, Marrakech, Rabat : 2-3 jours ouvrables',
        'Autres villes : 3-5 jours ouvrables',
      ]
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Délais de livraison',
      content: [
        'Traitement des commandes : 24h ouvrables',
        'Livraison express Agadir : sous 24h',
        'Livraison nationale : 2 à 5 jours ouvrables',
        'Vous serez contacté par SMS/WhatsApp pour le suivi',
      ]
    },
    {
      icon: <Package className="w-6 h-6" />,
      title: 'Emballage',
      content: [
        'Tous les flacons sont soigneusement emballés',
        'Emballage luxueux avec protection renforcée',
        'Coffrets cadeaux disponibles sur demande',
        'Emballage discret pour les commandes personnelles',
      ]
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Frais de livraison',
      content: [
        'Livraison GRATUITE à Agadir',
        'Livraison nationale : frais selon la ville',
        'Pack & Bundles : livraison offerte partout au Maroc',
        'Paiement à la livraison disponible partout',
      ]
    },
  ]

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-xs tracking-[0.35em] text-gray-400 uppercase mb-3 block">
              AF PARFUM
            </span>
            <h1 className="text-3xl md:text-4xl font-serif text-black mb-4 tracking-wide">
              {t('livraisonTitle')}
            </h1>
            <div className="section-divider" />
          </div>

          {/* Intro */}
          <p className="text-gray-500 text-center max-w-xl mx-auto mb-12 leading-relaxed">
            Chez AF PARFUM, nous mettons tout en œuvre pour vous livrer vos fragrances de luxe rapidement et en parfait état, partout au Maroc.
          </p>

          {/* Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-lg p-6 black-border-glow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-black rounded-sm text-white flex-shrink-0">
                    {section.icon}
                  </div>
                  <h2 className="text-lg font-serif text-black">{section.title}</h2>
                </div>
                <ul className="space-y-2">
                  {section.content.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-500">
                      <span className="text-black mt-0.5">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Contact */}
          <div className="bg-black text-white rounded-lg p-8 text-center">
            <Phone className="w-8 h-8 mx-auto mb-4 text-gray-300" />
            <h2 className="text-xl font-serif mb-2">Une question sur votre livraison ?</h2>
            <p className="text-gray-400 text-sm mb-6">Notre équipe est disponible 7j/7 pour vous répondre.</p>
            <a
              href="https://wa.me/212710618485"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black text-sm font-semibold uppercase tracking-wider rounded-sm hover:bg-gray-100 transition-colors"
            >
              WhatsApp : +212 710 618 485
            </a>
          </div>
        </motion.div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
