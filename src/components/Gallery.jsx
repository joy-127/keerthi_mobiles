import { motion } from 'framer-motion';
import { gallery } from '../data/store';

export default function Gallery() {
  return (
    <section className="py-28 bg-ink2/40">
      <div className="max-w-6xl mx-auto px-[5vw]">
        <div className="mb-10">
          <div className="section-label">Our Store</div>
          <h2 className="section-title text-[clamp(1.8rem,4vw,3rem)]">Gallery</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {gallery.map((g, i) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ scale: 1.03 }}
              className="relative rounded-xl overflow-hidden aspect-square group"
            >
              <img src={g.img} alt={g.caption} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent flex items-end p-3">
                <span className="text-xs text-paper/90 font-ui">{g.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
