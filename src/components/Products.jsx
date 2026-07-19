import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, categories, waUrl, whatsapp } from '../data/store';

export default function Products() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? products : products.filter((p) => p.cat === active);

  return (
    <section id="products" className="py-28">
      <div className="max-w-6xl mx-auto px-[5vw]">
        <div className="text-center mb-14">
          <div className="section-label justify-center">Product Universe</div>
          <h2 className="section-title text-[clamp(1.8rem,4vw,3rem)] mb-3">Everything Your Phone Needs</h2>
          <p className="text-paper/50 font-light leading-relaxed max-w-xl mx-auto">
            From premium protection to power solutions — handpicked accessories for every device.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 justify-center mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-2 rounded-full text-xs font-ui tracking-wide uppercase border transition-all ${
                active === c
                  ? 'bg-cyan/15 border-cyan text-cyan'
                  : 'border-white/10 text-paper/50 hover:border-cyan/40 hover:text-cyan'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-xl overflow-hidden group"
              >
                <div className="relative h-44 overflow-hidden bg-ink2">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {p.isOffer && p.offer > 0 && (
                    <span className="absolute top-3 left-3 bg-cyan text-ink text-[0.65rem] font-bold px-2.5 py-1 rounded uppercase tracking-wide">
                      Offer
                    </span>
                  )}
                  {p.isNew && (
                    <span className="absolute top-3 right-3 bg-purple/80 text-white text-[0.65rem] font-bold px-2.5 py-1 rounded uppercase tracking-wide">
                      New
                    </span>
                  )}
                  {p.stock === 0 && (
                    <div className="absolute inset-0 bg-ink/70 flex items-center justify-center text-xs uppercase tracking-widest text-paper/70">
                      Out of Stock
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="text-[0.65rem] uppercase tracking-wider text-cyan/70 mb-1">{p.cat}</div>
                  <h3 className="font-ui font-medium text-sm mb-1.5 leading-snug">{p.name}</h3>
                  <p className="text-xs text-paper/45 mb-3 leading-relaxed">{p.desc}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      {p.price > 0 ? (
                        <>
                          <span className="font-display font-bold text-cyan">₹{p.offer || p.price}</span>
                          {p.offer > 0 && p.offer < p.price && (
                            <span className="text-xs text-paper/30 line-through ml-2">₹{p.price}</span>
                          )}
                        </>
                      ) : (
                        <span className="font-display font-bold text-cyan text-sm">Enquire</span>
                      )}
                    </div>
                    <a
                      href={waUrl(whatsapp.msgProduct(p.name))}
                      target="_blank" rel="noreferrer"
                      className="text-wa text-xs font-medium hover:underline"
                    >
                      💬 Enquire
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
