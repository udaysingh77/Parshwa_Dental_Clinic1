import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQS } from '../data/clinicData';

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
        open ? 'border-blue-300 shadow-md shadow-blue-100' : 'border-slate-200 hover:border-blue-200'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-blue-50 transition-colors"
        aria-expanded={open}
      >
        <span className={`font-semibold text-base ${open ? 'text-blue-700' : 'text-slate-800'}`}>
          {faq.q}
        </span>
        <span className={`ml-4 flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
          open ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
        }`}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-5 bg-blue-50/50">
          <p className="text-slate-600 text-sm leading-relaxed pt-3">{faq.a}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FAQ() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section id="faq" className="py-24 bg-white" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            FAQ
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mb-3">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-slate-500 text-base">Everything you need to know before your visit.</p>
        </motion.div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-10 p-6 bg-blue-50 rounded-2xl border border-blue-100"
        >
          <p className="text-slate-700 font-medium mb-3">Still have questions? We're here to help!</p>
          <a
            href={`https://wa.me/918329064978?text=Hello%20Doctor%2C%20I%20have%20a%20question`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25d366] text-white font-bold px-6 py-3 rounded-full hover:bg-[#20be5a] transition-all hover:scale-105"
          >
            💬 Ask on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
