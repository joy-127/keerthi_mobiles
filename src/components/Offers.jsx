import { motion } from 'framer-motion';
import { offers } from '../data/store';

const badgeColor = {
  Limited: 'bg-blue/20 text-blue border-blue/40',
  Popular: 'bg-purple/20 text-purple border-purple/40',
  Free: 'bg-cyan/20 text-cyan border-cyan/40',
  Student: 'bg-blue/20 text-blue border-blue/40',
};

export default function Offers() {
  return (
    <section id="offers" className="py-28">
      <div className="max-w-6xl mx-auto px-[5vw]">
        <div className="mb-12">
          <div className="section-label">Hot Deals</div>
          <h2 className="section-title text-[clamp(1.8rem,4vw,3rem)]">Current Offers</h2>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-4 -mx-[5vw] px-[5vw] snap-x">
          {offers.map((o, i) => (
            <motion.div
              key={o.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass rounded-xl p-6 min-w-[280px] snap-start flex-shrink-0"
            >
              <span className={`inline-block text-[0.65rem] font-bold uppercase tracking-wide px-2.5 py-1 rounded border mb-4 ${badgeColor[o.badge] || badgeColor.Limited}`}>
                {o.badge}
              </span>
              <h3 className="font-display font-bold text-lg mb-2">{o.title}</h3>
              <p className="text-sm text-paper/50 leading-relaxed mb-4">{o.desc}</p>
              {o.price > 0 && (
                <div>
                  <span className="font-display font-bold text-cyan text-xl">₹{o.oprice}</span>
                  <span className="text-sm text-paper/30 line-through ml-2">₹{o.price}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
