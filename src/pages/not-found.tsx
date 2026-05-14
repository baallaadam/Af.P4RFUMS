import { Link } from 'wouter'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function NotFoundPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[120px] font-serif text-gray-100 font-bold leading-none mb-6">
            404
          </p>
          <h1 className="text-3xl font-serif text-black mb-4 tracking-wide">
            Page introuvable
          </h1>
          <p className="text-gray-400 mb-10 max-w-sm mx-auto text-sm">
            Cette page n'existe pas ou a été déplacée. Découvrez nos collections de fragrances de luxe.
          </p>
          <Link
            href="/"
            className="inline-block px-10 py-3.5 black-btn text-xs font-semibold uppercase tracking-widest rounded-sm"
          >
            Retour à l'accueil
          </Link>
        </motion.div>
      </div>
      <Footer />
    </main>
  )
}
