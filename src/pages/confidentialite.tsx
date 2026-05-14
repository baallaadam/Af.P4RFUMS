import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { useLanguage } from '@/lib/language-context'

export default function ConfidentialitePage() {
  const { t } = useLanguage()

  const sections = [
    {
      title: 'Collecte d\'informations',
      content: 'Nous collectons uniquement les informations nécessaires au traitement de votre commande : nom complet, numéro de téléphone (WhatsApp), adresse de livraison et ville. Ces informations sont fournies volontairement lors de votre commande.'
    },
    {
      title: 'Utilisation des données',
      content: 'Vos informations personnelles sont utilisées exclusivement pour : traiter et livrer votre commande, vous contacter pour la confirmation de livraison, résoudre tout problème lié à votre commande, et améliorer nos services.'
    },
    {
      title: 'Protection des données',
      content: 'Nous prenons la protection de vos données très au sérieux. Vos informations ne sont jamais vendues, échangées ou transmises à des tiers à des fins commerciales. Seule notre équipe de livraison a accès aux informations nécessaires pour votre commande.'
    },
    {
      title: 'Cookies',
      content: 'Notre site utilise des cookies essentiels pour le bon fonctionnement du panier et de vos préférences (langue, favoris). Aucun cookie de suivi publicitaire n\'est utilisé. Vos préférences sont stockées localement sur votre appareil.'
    },
    {
      title: 'Vos droits',
      content: 'Vous avez le droit d\'accéder, de corriger ou de supprimer vos données personnelles à tout moment. Pour exercer ces droits, contactez-nous via WhatsApp au +212 710 618 485. Nous traiterons votre demande dans les 72 heures.'
    },
    {
      title: 'Conservation des données',
      content: 'Vos données de commande sont conservées pendant une durée maximale de 12 mois à des fins de service après-vente et comptables, puis supprimées définitivement.'
    },
  ]

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 py-12 md:py-20">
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
              {t('confidentialiteTitle')}
            </h1>
            <div className="section-divider" />
          </div>

          {/* Intro */}
          <div className="flex items-center gap-4 bg-gray-50 rounded-lg p-6 mb-10">
            <div className="w-12 h-12 flex items-center justify-center bg-black rounded-sm flex-shrink-0">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Chez AF PARFUM, nous respectons votre vie privée. Cette politique explique comment nous collectons, utilisons et protégeons vos informations personnelles.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className="border-b border-gray-100 pb-6"
              >
                <h2 className="text-lg font-serif text-black mb-3 tracking-wide">{section.title}</h2>
                <p className="text-sm text-gray-500 leading-relaxed">{section.content}</p>
              </motion.div>
            ))}
          </div>

          {/* Last updated */}
          <p className="text-xs text-gray-400 text-center mt-10 pt-6 border-t border-gray-100">
            Dernière mise à jour : Mai 2025 · AF PARFUM
          </p>
        </motion.div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
