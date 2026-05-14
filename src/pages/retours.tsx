import { motion } from 'framer-motion'
import { RefreshCw, AlertCircle, CheckCircle, X } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { useLanguage } from '@/lib/language-context'

export default function RetoursPage() {
  const { t } = useLanguage()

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
              {t('retourTitle')}
            </h1>
            <div className="section-divider" />
          </div>

          <div className="prose prose-sm max-w-none space-y-8">
            {/* Intro */}
            <div className="bg-gray-50 rounded-lg p-6">
              <p className="text-gray-600 leading-relaxed">
                Votre satisfaction est notre priorité. Si vous n'êtes pas entièrement satisfait de votre commande,
                nous sommes là pour vous aider. Veuillez lire attentivement notre politique de retour ci-dessous.
              </p>
            </div>

            {/* Accepted */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-sm bg-black flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-xl font-serif text-black">Retours acceptés</h2>
              </div>
              <ul className="space-y-3 text-sm text-gray-600">
                {[
                  'Flacon reçu endommagé ou cassé',
                  'Produit différent de la commande passée',
                  'Flacon non ouvert, dans son emballage original',
                  'Signalement dans les 48h suivant la réception',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-green-600 mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <hr className="border-gray-100" />

            {/* Not accepted */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-sm bg-gray-200 flex items-center justify-center">
                  <X className="w-4 h-4 text-gray-600" />
                </div>
                <h2 className="text-xl font-serif text-black">Retours non acceptés</h2>
              </div>
              <ul className="space-y-3 text-sm text-gray-600">
                {[
                  'Flacons ouverts ou partiellement utilisés',
                  'Produits sans leur emballage original',
                  'Signalements après 48h de réception',
                  'Changement d\'avis après ouverture',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-red-400 mt-0.5 flex-shrink-0">✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <hr className="border-gray-100" />

            {/* Process */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-sm bg-black flex items-center justify-center">
                  <RefreshCw className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-xl font-serif text-black">Processus de retour</h2>
              </div>
              <div className="space-y-4">
                {[
                  { step: '01', title: 'Contactez-nous', desc: 'Envoyez un message WhatsApp avec votre numéro de commande et une photo du problème.' },
                  { step: '02', title: 'Validation', desc: 'Notre équipe examine votre demande sous 24h ouvrables.' },
                  { step: '03', title: 'Renvoi', desc: 'Si validé, nous organisons le retour et le remplacement à nos frais.' },
                  { step: '04', title: 'Remboursement', desc: 'Si le remplacement n\'est pas possible, un remboursement complet est effectué.' },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4 bg-gray-50 rounded-lg p-4">
                    <span className="text-2xl font-serif text-gray-200 font-bold flex-shrink-0">{item.step}</span>
                    <div>
                      <p className="text-sm font-semibold text-black mb-1">{item.title}</p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Important notice */}
            <div className="bg-black text-white rounded-lg p-6 text-center">
              <AlertCircle className="w-6 h-6 mx-auto mb-3 text-gray-400" />
              <p className="text-sm text-gray-300 leading-relaxed">
                Pour tout retour ou réclamation, contactez-nous dans les <strong className="text-white">48 heures</strong> suivant
                la réception de votre commande via WhatsApp au{' '}
                <a href="https://wa.me/212710618485" className="text-white underline">+212 710 618 485</a>.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
