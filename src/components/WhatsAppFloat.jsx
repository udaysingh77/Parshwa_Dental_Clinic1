import { motion } from 'framer-motion';
import { CLINIC } from '../data/clinicData';

export default function WhatsAppFloat() {
  const url = `https://wa.me/${CLINIC.whatsapp}?text=Hello%20Doctor%2C%20I%20want%20to%20book%20an%20appointment`;
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      id="whatsapp-float-btn"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25d366] rounded-full shadow-2xl shadow-green-400/40 flex items-center justify-center text-3xl whatsapp-pulse"
    >
      💬
    </motion.a>
  );
}
