import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINKS = [
  { href: '#products', label: 'Products' },
  { href: '#services', label: 'Services' },
  { href: '#offers', label: 'Offers' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-[70px] px-[5vw] flex items-center justify-between transition-all duration-300 border-b ${
          scrolled ? 'bg-ink/95 border-cyan/10' : 'bg-ink/75 border-cyan/5'
        } backdrop-blur-xl`}
      >
        <a href="#hero" onClick={(e) => { e.preventDefault(); go('#hero'); }} className="font-display text-sm tracking-[0.18em] font-bold">
          KEERTHI <span className="text-cyan">MOBILES</span>
        </a>

        <ul className="hidden md:flex gap-8 list-none">
          {LINKS.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="font-ui text-[0.82rem] tracking-[0.12em] uppercase text-paper/65 hover:text-cyan transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-cyan scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => go('#contact')}
              className="font-ui text-[0.82rem] tracking-[0.12em] uppercase text-cyan border border-cyan/35 bg-gradient-to-br from-blue/20 to-cyan/10 px-5 py-2 rounded hover:bg-cyan/20 hover:shadow-glowCyan transition-all"
            >
              Book Service
            </button>
          </li>
        </ul>

        <button
          className="md:hidden flex flex-col gap-[5px] p-1.5"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-[1.5px] bg-cyan transition-all ${open ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
          <span className={`block w-6 h-[1.5px] bg-cyan transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-[1.5px] bg-cyan transition-all ${open ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-[70px] z-40 bg-ink/97 backdrop-blur-2xl flex flex-col items-center justify-center gap-10 md:hidden"
          >
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="font-display text-2xl tracking-[0.15em] uppercase hover:text-cyan transition-colors"
              >
                {l.label}
              </button>
            ))}
            <button onClick={() => go('#contact')} className="font-display text-2xl tracking-[0.15em] uppercase text-cyan">
              Book Service →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
