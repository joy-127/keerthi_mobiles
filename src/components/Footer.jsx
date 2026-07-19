import { products, services } from '../data/store';

export default function Footer() {
  return (
    <footer className="border-t border-cyan/5 py-16">
      <div className="max-w-6xl mx-auto px-[5vw]">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="font-display text-sm tracking-[0.18em] font-bold mb-4">
              KEERTHI <span className="text-cyan">MOBILES</span>
            </div>
            <p className="text-sm text-paper/45 leading-relaxed max-w-xs">
              Your trusted mobile accessories and repair destination in Batlagundu. Premium products, expert service, unmatched trust.
            </p>
          </div>
          <div>
            <h4 className="font-ui text-xs uppercase tracking-wider text-cyan/70 mb-4">Products</h4>
            <ul className="space-y-2">
              {products.slice(0, 5).map((p) => (
                <li key={p.id} className="text-sm text-paper/45">{p.name}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-ui text-xs uppercase tracking-wider text-cyan/70 mb-4">Services</h4>
            <ul className="space-y-2">
              {services.slice(0, 5).map((s) => (
                <li key={s.id} className="text-sm text-paper/45">{s.name}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-6 border-t border-white/5 text-xs text-paper/35">
          <div>© {new Date().getFullYear()} <span className="text-paper/60">Keerthi Mobiles</span> · Batlagundu, Tamil Nadu</div>
        </div>
      </div>
    </footer>
  );
}
