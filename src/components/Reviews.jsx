import { motion } from 'framer-motion';
import { reviews } from '../data/store';

export default function Reviews() {
  return (
    <section id="reviews" className="py-28">
      <div className="max-w-6xl mx-auto px-[5vw]">
        <div className="text-center mb-14">
          <div className="section-label justify-center">Customer Stories</div>
          <h2 className="section-title text-[clamp(1.8rem,4vw,3rem)]">Trusted by Batlagundu</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="glass rounded-xl p-6"
            >
              <div className="text-cyan mb-3 text-sm">{'★'.repeat(r.stars)}</div>
              <p className="text-sm text-paper/70 leading-relaxed mb-5">"{r.text}"</p>
              <div className="font-ui font-semibold text-sm">{r.name}</div>
              <div className="text-xs text-paper/40">{r.role}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
