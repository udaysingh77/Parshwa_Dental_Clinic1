import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { SERVICES } from '../data/clinicData';

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mb-4">
            Advanced Treatments, <span className="gradient-text">Gentle Touch</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base">
            Comprehensive dental care for the entire family — from routine cleanings to smile transformations.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-hover group bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-blue-100 cursor-default"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              {/* Gradient bar */}
              <div className={`h-1 w-10 rounded-full bg-gradient-to-r ${service.color} mb-4 group-hover:w-full transition-all duration-500`} />
              <h3 className="font-display font-bold text-lg text-slate-900 mb-2">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
              <a
                href="#appointment"
                className={`inline-flex items-center gap-1 mt-4 text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent hover:underline`}
              >
                Book Now →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
