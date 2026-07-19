import { motion } from 'framer-motion';
import { services, waUrl, whatsapp, contact } from '../data/store';

export default function Services() {
  return (
    <section id="services" className="py-28 bg-ink2/40">
      <div className="max-w-6xl mx-auto px-[5vw] grid lg:grid-cols-[0.9fr_1.3fr] gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">Expert Repair Lab</div>
          <h2 className="section-title text-[clamp(1.8rem,4vw,3rem)] mb-4">
            Professional<br />Mobile Services
          </h2>
          <p className="text-paper/50 font-light leading-relaxed max-w-md mb-10">
            Certified technicians. Genuine parts. Fast turnaround. Every repair backed by our quality guarantee.
          </p>
          <div className="flex flex-col gap-3">
            <a
              href={waUrl(whatsapp.msgGeneral)}
              target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 w-fit px-7 py-3 bg-gradient-to-br from-blue to-cyan/80 text-ink font-bold text-sm uppercase tracking-wide rounded shadow-glowBlue hover:-translate-y-0.5 transition-all"
            >
              💬 Quick Enquiry
            </a>
            <a
              href={`tel:${contact.phone}`}
              className="inline-flex items-center gap-2 w-fit px-7 py-3 border border-white/20 text-paper font-medium text-sm uppercase tracking-wide rounded hover:border-cyan hover:text-cyan transition-all"
            >
              📞 Call Now
            </a>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass rounded-xl p-5"
            >
              <div className="text-2xl mb-3">{s.icon}</div>
              <h3 className="font-ui font-semibold text-sm mb-1.5">{s.name}</h3>
              <p className="text-xs text-paper/45 leading-relaxed mb-3">{s.desc}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-cyan font-semibold">{s.price > 0 ? `From ₹${s.price}` : 'Free'}</span>
                <span className="text-paper/35">{s.time}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
