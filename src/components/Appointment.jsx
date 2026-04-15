import { useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { CLINIC } from '../data/clinicData';

// ── Replace these with your real EmailJS credentials ──
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';
// ─────────────────────────────────────────────────────

const INITIAL = { name: '', phone: '', email: '', date: '', message: '' };

export default function Appointment() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const formRef = useRef(null);
  const [form, setForm]       = useState(INITIAL);
  const [status, setStatus]   = useState('idle'); // idle | loading | success | error
  const [errors, setErrors]   = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())                   e.name    = 'Name is required';
    if (!/^[0-9]{10}$/.test(form.phone))     e.phone   = 'Enter a valid 10-digit phone number';
    if (!/\S+@\S+\.\S+/.test(form.email))    e.email   = 'Enter a valid email address';
    if (!form.date)                           e.date    = 'Please select a preferred date';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) { setErrors(validationErrors); return; }
    setStatus('loading');
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      setStatus('success');
      setForm(INITIAL);
    } catch {
      setStatus('error');
    }
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border text-slate-800 text-sm outline-none transition-all focus:ring-2 focus:ring-blue-400 ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white hover:border-blue-300 focus:border-blue-400'
    }`;

  return (
    <section id="appointment" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left ─ Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
              Book Appointment
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 leading-tight mb-5">
              Ready for a <span className="gradient-text">Healthier Smile?</span>
            </h2>
            <p className="text-slate-500 text-base leading-relaxed mb-8">
              Fill out the form and we'll confirm your appointment within 24 hours. You can also call us directly or message us on WhatsApp for instant booking.
            </p>

            {/* Quick contact */}
            <div className="flex flex-col gap-4">
              <a
                href={`tel:${CLINIC.phone}`}
                className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100 hover:border-blue-300 hover:bg-blue-100 transition-all group"
              >
                <span className="text-2xl">📞</span>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Call Directly</p>
                  <p className="font-bold text-blue-700">{CLINIC.phone}</p>
                </div>
                <span className="ml-auto text-blue-500 font-semibold text-sm group-hover:underline">Call Now →</span>
              </a>
              <a
                href={`https://wa.me/${CLINIC.whatsapp}?text=Hello%20Doctor%2C%20I%20want%20to%20book%20an%20appointment`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl border border-green-100 hover:border-green-300 hover:bg-green-100 transition-all group"
              >
                <span className="text-2xl">💬</span>
                <div>
                  <p className="text-xs text-slate-500 font-medium">WhatsApp Us</p>
                  <p className="font-bold text-green-700">+91 {CLINIC.phone}</p>
                </div>
                <span className="ml-auto text-green-500 font-semibold text-sm group-hover:underline">Chat Now →</span>
              </a>
            </div>
          </motion.div>

          {/* Right ─ Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl shadow-blue-50"
          >
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="text-green-600" size={36} />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900">Appointment Requested!</h3>
                <p className="text-slate-500 text-sm max-w-xs">
                  Thank you! We've received your request and will confirm your appointment within 24 hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 text-blue-600 font-semibold text-sm hover:underline"
                >
                  Book another appointment
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <h3 className="font-display font-bold text-xl text-slate-900 mb-6">
                  📅 Schedule Your Visit
                </h3>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="name">Full Name *</label>
                    <input id="name" name="name" type="text" placeholder="Priya Sharma" value={form.name} onChange={handleChange} className={inputClass('name')} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="phone">Phone Number *</label>
                    <input id="phone" name="phone" type="tel" placeholder="9876543210" value={form.phone} onChange={handleChange} className={inputClass('phone')} />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="email">Email Address *</label>
                    <input id="email" name="email" type="email" placeholder="you@email.com" value={form.email} onChange={handleChange} className={inputClass('email')} />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="date">Preferred Date *</label>
                    <input id="date" name="date" type="date" value={form.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]} className={inputClass('date')} />
                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="message">Message / Treatment Required</label>
                  <textarea id="message" name="message" rows={3} placeholder="e.g. I need a teeth cleaning / root canal consultation..." value={form.message} onChange={handleChange} className={`${inputClass('message')} resize-none`} />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
                    <AlertCircle size={16} />
                    Something went wrong. Please try calling us directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <><Loader size={18} className="animate-spin" /> Sending...</>
                  ) : (
                    <><Send size={18} /> Book My Appointment</>
                  )}
                </button>
                <p className="text-xs text-slate-400 text-center mt-3">
                  Your information is safe with us. We'll never share your details.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
