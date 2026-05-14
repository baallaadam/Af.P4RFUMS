import { motion } from 'framer-motion'
import { Link } from 'wouter'
import { ProductCard } from './product-card'
import { products } from '@/lib/products'
import { useLanguage } from '@/lib/language-context'

export function ProductsSection() {
  const { t } = useLanguage()
  const menProducts = products.filter(p => p.category === 'men')
  const womenProducts = products.filter(p => p.category === 'women')

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Men's Collection */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <span className="text-xs tracking-[0.35em] text-gray-400 uppercase mb-3 block">
              {t('forHim')}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif tracking-wide text-black">
              {t('mensCollection')}
            </h2>
            <div className="section-divider" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {menProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/men"
              className="inline-block px-10 py-3 border border-black text-black text-xs font-semibold uppercase tracking-widest rounded-sm hover:bg-black hover:text-white transition-all duration-300"
            >
              {t('mensCollection')}
            </Link>
          </div>
        </motion.div>

        {/* Women's Collection */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <span className="text-xs tracking-[0.35em] text-gray-400 uppercase mb-3 block">
              {t('forHer')}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif tracking-wide text-black">
              {t('womensCollection')}
            </h2>
            <div className="section-divider" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {womenProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/women"
              className="inline-block px-10 py-3 border border-black text-black text-xs font-semibold uppercase tracking-widest rounded-sm hover:bg-black hover:text-white transition-all duration-300"
            >
              {t('womensCollection')}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
