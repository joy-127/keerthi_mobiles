import { motion } from 'framer-motion';
import { whatsapp, waUrl } from '../data/store';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center text-center px-[5vw] pt-32 pb-20 overflow-hidden">
      {/* ambient orbs */}
      <motion.div
        className="absolute rounded-full blur-[80px] pointer-events-none w-[520px] h-[520px] -top-24 -left-36"
        style={{ background: 'radial-gradient(circle, rgba(13,143,255,0.18) 0%, transparent 70%)' }}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full blur-[80px] pointer-events-none w-[400px] h-[400px] -bottom-12 -right-24"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)' }}
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute rounded-full blur-[80px] pointer-events-none w-[280px] h-[280px] top-[40%] left-[60%]"
        style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.1) 0%, transparent 70%)' }}
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <div className="relative z-10">
        <motion.div {...fadeUp(0.1)} className="flex items-center justify-center gap-3 mb-6 font-ui text-xs tracking-[0.35em] text-cyan uppercase">
          <span className="w-10 h-px bg-cyan/50" /> Batlagundu · Tamil Nadu · Est. 2018 <span className="w-10 h-px bg-cyan/50" />
        </motion.div>

        <motion.h1 {...fadeUp(0.25)} className="font-display font-black leading-none text-[clamp(2.8rem,8vw,7rem)] tracking-[0.06em] mb-4">
          <span className="block">KEERTHI</span>
          <span className="block text-gradient drop-shadow-[0_0_30px_rgba(0,245,255,0.4)]">MOBILES</span>
        </motion.h1>

        <motion.p {...fadeUp(0.4)} className="text-[clamp(0.95rem,2.5vw,1.2rem)] text-paper/55 leading-relaxed max-w-[500px] mx-auto mb-10 font-light">
          <strong className="text-paper/85 font-medium">Premium Accessories.</strong>
          <br />Expert Mobile Service.<br />Trusted by Batlagundu.
        </motion.p>

        <motion.div {...fadeUp(0.55)} className="flex flex-wrap gap-4 justify-center">
          <a
            href="#products"
            className="px-9 py-3.5 bg-gradient-to-br from-blue to-cyan/80 text-ink font-bold font-ui text-sm tracking-[0.08em] uppercase rounded shadow-[0_0_24px_rgba(13,143,255,0.4)] hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(13,143,255,0.6)] transition-all"
          >
            Explore Products
          </a>
          <a
            href="#contact"
            className="px-9 py-3.5 bg-transparent text-paper font-medium font-ui text-sm tracking-[0.08em] uppercase border border-white/20 rounded hover:border-cyan hover:text-cyan hover:bg-cyan/5 transition-all"
          >
            Book Service
          </a>
          <a
            href={waUrl(whatsapp.msgGeneral)}
            target="_blank" rel="noreferrer"
            className="px-9 py-3.5 bg-wa/15 text-wa font-semibold font-ui text-sm tracking-[0.06em] border border-wa/35 rounded hover:bg-wa/25 hover:shadow-[0_0_20px_rgba(37,211,102,0.25)] transition-all flex items-center gap-2"
          >
            💬 WhatsApp Us
          </a>
        </motion.div>
      </div>

      <motion.div {...fadeUp(1)} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[0.65rem] tracking-[0.25em] text-cyan/50 uppercase">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-cyan to-transparent"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
