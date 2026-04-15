import { CLINIC } from '../data/clinicData';
import { Phone, Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${CLINIC.whatsapp}?text=Hello%20Doctor%2C%20I%20want%20to%20book%20an%20appointment`;

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🦷</span>
              <div>
                <p className="font-display font-bold text-white text-lg leading-tight">{CLINIC.name}</p>
                <p className="text-blue-400 text-xs font-medium">Kandivali West, Mumbai</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-5">
              {CLINIC.tagline}. We're committed to providing the highest quality dental care in a comfortable, caring environment.
            </p>
            <div className="flex gap-3">
              <a
                href={`tel:${CLINIC.phone}`}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
              >
                <Phone size={15} /> Call Us
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25d366] hover:bg-[#20be5a] text-white px-4 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {['home','about','services','reviews','appointment','faq','contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link}`}
                    className="text-slate-400 hover:text-blue-400 capitalize transition-colors"
                  >
                    {link.charAt(0).toUpperCase() + link.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="leading-relaxed">📍 {CLINIC.address}</li>
              <li>📞 <a href={`tel:${CLINIC.phone}`} className="hover:text-blue-400 transition-colors">{CLINIC.phone}</a></li>
              <li>✉️ <a href={`mailto:${CLINIC.email}`} className="hover:text-blue-400 transition-colors break-all">{CLINIC.email}</a></li>
              <li className="pt-1">
                <p className="text-slate-300 font-medium text-xs mb-1">Clinic Hours:</p>
                <p className="text-xs">{CLINIC.timings.weekdays}</p>
                <p className="text-xs">{CLINIC.timings.sunday}</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} {CLINIC.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={12} className="text-red-400 fill-red-400" /> for better dental health
          </p>
        </div>
      </div>
    </footer>
  );
}
