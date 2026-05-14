import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'

const reviews = [
  {
    id: 1,
    name: 'Yassine M.',
    rating: 5,
    comment: 'Royal Aventus Spirit est absolument incroyable ! Il tient toute la journée et je reçois des compliments partout où je vais. La qualité rivalise avec les grandes marques.',
    product: 'Royal Aventus Spirit',
    city: 'Agadir'
  },
  {
    id: 2,
    name: 'Fatima Z.',
    rating: 5,
    comment: "Amber Rouge Elixir est mon nouveau parfum signature. Les notes d'ambre sont si riches et luxueuses. Parfait pour les occasions spéciales.",
    product: 'Amber Rouge Elixir',
    city: 'Casablanca'
  },
  {
    id: 3,
    name: 'Ahmed K.',
    rating: 5,
    comment: "J'ai commandé le pack 5 parfums et je suis impressionné par la variété et la qualité. Chaque fragrance est unique et longue durée. Excellent rapport qualité-prix !",
    product: 'Pack 5 Parfums',
    city: 'Marrakech'
  },
  {
    id: 4,
    name: 'Salma H.',
    rating: 5,
    comment: "Libre Rose Sensation est absolument divin ! Le mélange de lavande et de jasmin est si élégant. J'ai reçu tellement de compliments.",
    product: 'Libre Rose Sensation',
    city: 'Rabat'
  },
  {
    id: 5,
    name: 'Omar B.',
    rating: 5,
    comment: "Midnight Sauvage Essence est puissant mais raffiné. Parfait pour le soir. La projection et la longévité sont exceptionnelles.",
    product: 'Midnight Sauvage Essence',
    city: 'Fès'
  },
  {
    id: 6,
    name: 'Nadia L.',
    rating: 5,
    comment: "Velvet Good Girl sent exactement comme on pourrait l'imaginer — sucré, sophistiqué et irrésistible. Chaque dirham vaut la peine !",
    product: 'Velvet Good Girl',
    city: 'Tanger'
  }
]

export function ReviewsSection() {
  const { t } = useLanguage()

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${
          i < rating ? 'fill-black text-black' : 'fill-gray-200 text-gray-200'
        }`}
      />
    ))
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs tracking-[0.35em] text-gray-400 uppercase mb-3 block">
            {t('testimonials')}
          </span>
          <h2 className="text-3xl md:text-4xl font-serif tracking-wide text-black">
            {t('customerExperiences')}
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-lg p-6 black-border-glow"
            >
              <Quote className="w-6 h-6 text-gray-200 mb-3" />
              <div className="flex gap-0.5 mb-3">{renderStars(review.rating)}</div>
              <p className="text-gray-600 mb-4 leading-relaxed text-sm italic">
                &ldquo;{review.comment}&rdquo;
              </p>
              <div className="border-t border-gray-100 pt-4">
                <p className="text-black font-semibold text-sm">{review.name}</p>
                <p className="text-xs text-gray-400">{review.product} · {review.city}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust stat bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-14 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center"
        >
          {[
            { value: '500+', label: 'Clients satisfaits' },
            { value: '4.9★', label: 'Note moyenne' },
            { value: '48h', label: 'Livraison max' },
          ].map((stat) => (
            <div key={stat.label} className="p-4">
              <div className="text-2xl font-serif font-bold text-black mb-1">{stat.value}</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
