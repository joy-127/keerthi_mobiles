import { useState } from 'react';
import { motion } from 'framer-motion';
import { contact, waUrl, whatsapp } from '../data/store';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-28">
      <div className="max-w-6xl mx-auto px-[5vw]">
        <div className="mb-14">
          <div className="section-label">Get in Touch</div>
          <h2 className="section-title text-[clamp(1.8rem,4vw,3rem)]">Visit Us or<br />Send a Message</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {[
              { icon: '📍', label: 'Location', val: contact.businessName, sub: contact.address },
              { icon: '📞', label: 'Phone', val: contact.phone, sub: '' },
              { icon: '🕐', label: 'Working Hours', val: `${contact.openTime} – ${contact.closeTime}`, sub: contact.days },
              { icon: '⚡', label: 'Quick Turn', val: 'Same-Day Service', sub: 'Most repairs completed within hours' },
            ].map((c) => (
              <div key={c.label} className="flex gap-4">
                <div className="text-xl w-11 h-11 flex items-center justify-center rounded-lg glass flex-shrink-0">{c.icon}</div>
                <div>
                  <div className="text-[0.7rem] uppercase tracking-wider text-cyan/70">{c.label}</div>
                  <div className="font-medium">{c.val}</div>
                  {c.sub && <div className="text-xs text-paper/45 mt-0.5">{c.sub}</div>}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-3 pt-2">
              <a href={waUrl(whatsapp.msgGeneral)} target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded bg-wa/15 text-wa border border-wa/35 text-sm font-medium hover:bg-wa/25 transition-all">
                💬 Chat on WhatsApp
              </a>
              <a href={`tel:${contact.phone}`} className="px-5 py-2.5 rounded border border-white/20 text-sm font-medium hover:border-cyan hover:text-cyan transition-all">
                📞 Call Us Now
              </a>
            </div>

            <div className="rounded-xl overflow-hidden border border-cyan/10 h-64">
              <iframe title="map" src={contact.mapsEmbed} className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {!sent ? (
              <form onSubmit={submit} className="glass rounded-xl p-7 space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-wide text-paper/50 mb-2">Your Name</label>
                  <input required type="text" placeholder="Enter your name" className="w-full bg-ink2 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-cyan" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wide text-paper/50 mb-2">Phone Number</label>
                  <input required type="tel" placeholder="+91 XXXXX XXXXX" className="w-full bg-ink2 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-cyan" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wide text-paper/50 mb-2">Service Type</label>
                  <select className="w-full bg-ink2 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-cyan">
                    <option value="">Select a service...</option>
                    <option>Display Replacement</option>
                    <option>Battery Replacement</option>
                    <option>Charging Port Repair</option>
                    <option>Software Flashing</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wide text-paper/50 mb-2">Message</label>
                  <textarea rows={4} placeholder="Describe your issue or enquiry..." className="w-full bg-ink2 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-cyan resize-none" />
                </div>
                <button type="submit" className="w-full py-3.5 bg-gradient-to-br from-blue to-cyan/80 text-ink font-bold text-sm uppercase tracking-wide rounded hover:-translate-y-0.5 transition-all">
                  Send Enquiry →
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-xl p-10 text-center"
              >
                <div className="text-cyan font-display font-bold tracking-wide mb-2">✓ ENQUIRY SENT SUCCESSFULLY</div>
                <p className="text-sm text-paper/50">We'll WhatsApp you within 30 minutes.</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
