import { motion } from 'framer-motion';
import { Phone, MessageCircle, Calendar, Star, ChevronDown } from 'lucide-react';
import { CLINIC } from '../data/clinicData';

export default function Hero() {
  const whatsappUrl = `https://wa.me/${CLINIC.whatsapp}?text=Hello%20Doctor%2C%20I%20want%20to%20book%20an%20appointment`;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-700/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating tooth icons */}
      {['🦷','✨','😁','🔬'].map((icon, i) => (
        <motion.span
          key={i}
          className="absolute text-3xl opacity-20 select-none pointer-events-none"
          style={{
            top: `${20 + i * 18}%`,
            left: i % 2 === 0 ? `${5 + i * 2}%` : undefined,
            right: i % 2 !== 0 ? `${5 + i * 2}%` : undefined,
          }}
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
        >
          {icon}
        </motion.span>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-200 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm"
        >
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          Rated 5.0 ⭐ — Trusted by 500+ Patients in Kandivali
        </motion.div>

        {/* Clinic name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-4"
        >
          DR. Drishti's{' '}
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
            Parshwa Dental Clinic
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-blue-100 text-lg sm:text-xl mb-3 font-light"
        >
          {CLINIC.tagline}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="text-blue-200/70 text-sm mb-10"
        >
          📍 {CLINIC.address}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href={`tel:${CLINIC.phone}`}
            id="hero-call-btn"
            className="flex items-center gap-2 bg-white text-blue-800 font-bold px-7 py-4 rounded-full shadow-2xl shadow-blue-900/40 hover:bg-blue-50 transition-all hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
          >
            <Phone size={18} className="text-blue-600" />
            📞 Call Now
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-whatsapp-btn"
            className="flex items-center gap-2 bg-[#25d366] hover:bg-[#20be5a] text-white font-bold px-7 py-4 rounded-full shadow-2xl shadow-green-900/30 transition-all hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
          >
            <MessageCircle size={18} />
            💬 WhatsApp Now
          </a>
          <a
            href="#appointment"
            id="hero-book-btn"
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold px-7 py-4 rounded-full shadow-2xl shadow-blue-500/30 transition-all hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
          >
            <Calendar size={18} />
            📅 Book Appointment
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-6 sm:gap-10"
        >
          {[
            { value: '500+', label: 'Happy Patients' },
            { value: '5.0⭐', label: 'Google Rating' },
            { value: '10+', label: 'Years Experience' },
            { value: '15+', label: 'Treatments' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display font-black text-2xl text-cyan-300">{stat.value}</p>
              <p className="text-blue-200/70 text-xs mt-0.5">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-blue-300/60 hover:text-blue-300 transition-colors"
      >
        <ChevronDown size={30} />
      </motion.a>
    </section>
  );
}
