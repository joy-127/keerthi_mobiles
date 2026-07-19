import { motion } from 'framer-motion';
import { whatsapp, waUrl } from '../data/store';

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={waUrl(whatsapp.msgGeneral)}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-wa flex items-center justify-center text-2xl shadow-[0_0_24px_rgba(37,211,102,0.5)]"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
    >
      💬
    </motion.a>
  );
}
