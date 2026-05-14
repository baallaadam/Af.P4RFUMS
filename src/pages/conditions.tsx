import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { useLanguage } from '@/lib/language-context'

export default function ConditionsPage() {
  const { t } = useLanguage()

  const sections = [
    {
      title: '1. Objet',
      content: 'Les présentes Conditions Générales d\'Utilisation régissent l\'utilisation du site AF PARFUM et l\'achat de produits. En passant commande, vous acceptez l\'intégralité de ces conditions.'
    },
    {
      title: '2. Produits',
      content: 'AF PARFUM propose des fragrances inspirées de grandes maisons de parfumerie. Nos produits ne sont en aucun cas des contrefaçons. Les noms de marques sont utilisés uniquement à des fins d\'inspiration olfactive et de comparaison. Nous ne sommes affiliés à aucune marque de créateur.'
    },
    {
      title: '3. Prix',
      content: 'Tous les prix sont en Dirhams Marocains (MAD) et s\'entendent TTC. AF PARFUM se réserve le droit de modifier ses prix à tout moment. Les prix appliqués sont ceux en vigueur au moment de la commande.'
    },
    {
      title: '4. Commandes',
      content: 'Les commandes sont passées via WhatsApp. Votre commande n\'est confirmée qu\'après notre confirmation explicite par message. AF PARFUM se réserve le droit de refuser ou d\'annuler toute commande pour des raisons légitimes (erreur de prix, rupture de stock, etc.).'
    },
    {
      title: '5. Livraison',
      content: 'Les délais de livraison sont donnés à titre indicatif et peuvent varier selon votre région. AF PARFUM ne peut être tenu responsable de retards liés aux transporteurs. Consultez notre politique de livraison pour plus de détails.'
    },
    {
      title: '6. Paiement',
      content: 'Le paiement se fait exclusivement à la livraison (cash on delivery). Aucun paiement en ligne n\'est demandé. Méfiez-vous de toute tentative de paiement anticipé frauduleuse.'
    },
    {
      title: '7. Propriété intellectuelle',
      content: 'Tous les contenus du site AF PARFUM (textes, images, logos, visuels) sont la propriété exclusive d\'AF PARFUM. Toute reproduction, même partielle, est strictement interdite sans autorisation préalable.'
    },
    {
      title: '8. Litiges',
      content: 'En cas de litige, nous privilégions une résolution amiable. Contactez-nous d\'abord via WhatsApp. À défaut, les tribunaux compétents de la ville d\'Agadir seront seuls compétents.'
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
              {t('conditionsTitle')}
            </h1>
            <div className="section-divider" />
          </div>

          {/* Intro */}
          <div className="flex items-center gap-4 bg-gray-50 rounded-lg p-6 mb-10">
            <div className="w-12 h-12 flex items-center justify-center bg-black rounded-sm flex-shrink-0">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              En utilisant notre site et nos services, vous acceptez les présentes conditions générales. Veuillez les lire attentivement.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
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
