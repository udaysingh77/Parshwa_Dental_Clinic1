import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Stethoscope, Award } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: <Award className="text-blue-600" size={22} />, label: '10+ Years Experience' },
  { icon: <Heart className="text-rose-500" size={22} />, label: 'Patient-First Approach' },
  { icon: <Stethoscope className="text-cyan-600" size={22} />, label: 'Modern Technology' },
  { icon: <ShieldCheck className="text-emerald-600" size={22} />, label: 'Hygienic & Safe' },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-slate-50 to-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Image card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-1 shadow-2xl shadow-blue-200">
              <div className="bg-white rounded-[22px] overflow-hidden">
                {/* Decorative doctor card */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-10 flex flex-col items-center justify-center min-h-[380px] text-center">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-5xl shadow-xl mb-5">
                    👩‍⚕️
                  </div>
                  <h3 className="font-display font-bold text-2xl text-blue-900 mb-1">Dr. Drishti</h3>
                  <p className="text-blue-600 font-medium text-sm mb-4">BDS, MDS (Prosthodontics)</p>
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-slate-500 text-sm">Kandivali West's Most Trusted Dentist</p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-blue-50">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-2xl">🦷</div>
              <div>
                <p className="font-bold text-blue-900 text-sm">500+ Patients</p>
                <p className="text-slate-500 text-xs">Treated Successfully</p>
              </div>
            </div>
            <div className="absolute -top-5 -left-5 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-blue-50">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-2xl">✅</div>
              <div>
                <p className="font-bold text-slate-800 text-sm">5.0 ★ Rating</p>
                <p className="text-slate-500 text-xs">Google Reviews</p>
              </div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
              About Us
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 leading-tight mb-5">
              Your Smile is Our <span className="gradient-text">Top Priority</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-4">
              Welcome to <strong>DR. Drishti's Parshwa Dental Clinic</strong> — Kandivali's trusted destination for gentle, modern dental care. Dr. Drishti brings over 10 years of clinical expertise and a heartfelt dedication to transforming smiles.
            </p>
            <p className="text-slate-600 text-base leading-relaxed mb-8">
              We believe dental care should be comfortable, transparent, and affordable. Our clinic is equipped with the latest technology — digital X-rays, rotary RCT, and cosmetic tools — all in a warm, welcoming environment designed to ease your dental anxiety.
            </p>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {HIGHLIGHTS.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl p-3 hover:border-blue-200 hover:bg-blue-50 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    {h.icon}
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{h.label}</span>
                </div>
              ))}
            </div>

            <a
              href="#appointment"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-blue-200 transition-all hover:scale-105"
            >
              Book a Consultation →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
