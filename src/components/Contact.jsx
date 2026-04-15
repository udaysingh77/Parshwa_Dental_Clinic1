import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react';
import { CLINIC } from '../data/clinicData';

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const whatsappUrl = `https://wa.me/${CLINIC.whatsapp}?text=Hello%20Doctor%2C%20I%20want%20to%20book%20an%20appointment`;

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-50 to-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Contact Us
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mb-3">
            Find Us &amp; <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-slate-500 text-base max-w-lg mx-auto">
            We're conveniently located in Kandivali West. Come visit us or reach out anytime.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            {/* Address */}
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex gap-4 items-start hover:border-blue-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="text-blue-600" size={22} />
              </div>
              <div>
                <p className="font-bold text-slate-800 mb-1">Address</p>
                <p className="text-slate-500 text-sm leading-relaxed">{CLINIC.address}</p>
              </div>
            </div>

            {/* Phone */}
            <a
              href={`tel:${CLINIC.phone}`}
              className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex gap-4 items-center hover:border-blue-300 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Phone className="text-white" size={22} />
              </div>
              <div>
                <p className="font-bold text-slate-800 mb-0.5">Call Us</p>
                <p className="text-blue-600 font-semibold text-base">{CLINIC.phone}</p>
              </div>
              <span className="ml-auto text-blue-600 font-semibold text-sm">Tap to Call →</span>
            </a>

            {/* WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex gap-4 items-center hover:border-green-300 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-[#25d366] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <MessageCircle className="text-white" size={22} />
              </div>
              <div>
                <p className="font-bold text-slate-800 mb-0.5">WhatsApp</p>
                <p className="text-green-600 font-semibold text-base">+91 {CLINIC.phone}</p>
              </div>
              <span className="ml-auto text-green-600 font-semibold text-sm">Chat Now →</span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${CLINIC.email}`}
              className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex gap-4 items-center hover:border-purple-200 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Mail className="text-purple-600" size={22} />
              </div>
              <div>
                <p className="font-bold text-slate-800 mb-0.5">Email</p>
                <p className="text-purple-600 font-medium text-sm break-all">{CLINIC.email}</p>
              </div>
            </a>

            {/* Timings */}
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-5 flex gap-4 items-start text-white">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="text-white" size={22} />
              </div>
              <div>
                <p className="font-bold mb-2">Clinic Timings</p>
                <p className="text-blue-100 text-sm leading-relaxed">{CLINIC.timings.weekdays}</p>
                <p className="text-blue-100 text-sm mt-1">{CLINIC.timings.sunday}</p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 h-[440px] lg:h-full min-h-[400px]"
          >
            <iframe
              title="Parshwa Dental Clinic Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.5!2d72.8333!3d19.2090!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b6349f0d9d0f%3A0x9c57d0f8d0f8d0f8!2sKandivali%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
