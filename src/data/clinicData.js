// Clinic data – single source of truth
export const CLINIC = {
  name: "DR. Drishti's Parshwa Dental Clinic",
  doctor: "Dr. Drishti",
  tagline: "Gentle & Advanced Dental Care in Kandivali",
  address: "Shop No 2, Shri Yamuna CHS, Opp. Boraspada Road, Kandivali West, Mumbai – 400 067",
  phone: import.meta.env.VITE_CLINIC_PHONE || "8329064978",
  whatsapp: import.meta.env.VITE_CLINIC_WHATSAPP || "918329064978",
  email: import.meta.env.VITE_CLINIC_EMAIL || "parshwadentalclinic@gmail.com",
  mapSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.678!2d72.8296!3d19.2043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zS2FuZGl2YWxpIFdlc3QsIE11bWJhaQ!5e0!3m2!1sen!2sin!4v1680000000000",
  timings: {
    weekdays: "Mon – Sat: 10:00 AM – 1:00 PM & 5:00 PM – 9:00 PM",
    sunday: "Sunday: By Appointment Only",
  },
};

export const SERVICES = [
  {
    icon: "🦷",
    title: "Teeth Cleaning",
    description:
      "Professional scaling & polishing to remove plaque & tartar. Get a brighter, healthier smile in one visit.",
    color: "from-blue-500 to-cyan-400",
    bg: "bg-blue-50",
  },
  {
    icon: "🔬",
    title: "Root Canal Treatment",
    description:
      "Pain-free RCT using advanced rotary technology. Save your natural tooth and relieve dental pain effectively.",
    color: "from-indigo-500 to-blue-400",
    bg: "bg-indigo-50",
  },
  {
    icon: "🦴",
    title: "Dental Implants",
    description:
      "Permanent tooth replacement that looks, feels, and functions like your natural teeth. Restore your smile.",
    color: "from-sky-500 to-blue-400",
    bg: "bg-sky-50",
  },
  {
    icon: "✨",
    title: "Cosmetic Dentistry",
    description:
      "Teeth whitening, veneers, bonding & smile makeovers. Transform your smile with our cosmetic treatments.",
    color: "from-violet-500 to-purple-400",
    bg: "bg-violet-50",
  },
  {
    icon: "😁",
    title: "Braces & Aligners",
    description:
      "Traditional metal braces & clear aligners (Invisalign). Straighten your teeth discreetly and comfortably.",
    color: "from-teal-500 to-cyan-400",
    bg: "bg-teal-50",
  },
  {
    icon: "👶",
    title: "Pediatric Dentistry",
    description:
      "Gentle, child-friendly dental care. We make dental visits fun and stress-free for your little ones.",
    color: "from-pink-500 to-rose-400",
    bg: "bg-pink-50",
  },
];

export const REVIEWS = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "Absolutely amazing experience! Dr. Drishti is incredibly gentle and professional. My root canal was completely painless. Highly recommend to everyone!",
    date: "March 2024",
    avatar: "PS",
  },
  {
    name: "Rahul Mehta",
    rating: 5,
    text: "Best dental clinic in Kandivali! The clinic is very clean, staff is friendly, and Dr. Drishti explained everything clearly. My smile makeover turned out perfect.",
    date: "February 2024",
    avatar: "RM",
  },
  {
    name: "Anjali Patil",
    rating: 5,
    text: "I was very scared of dentists but Dr. Drishti made me feel so comfortable. Got my braces done here and the results are outstanding. Thank you!",
    date: "January 2024",
    avatar: "AP",
  },
  {
    name: "Suresh Kumar",
    rating: 5,
    text: "Excellent service and very reasonable pricing. Dr. Drishti is knowledgeable and patient. The dental implant procedure was smooth and painless.",
    date: "December 2023",
    avatar: "SK",
  },
  {
    name: "Meera Joshi",
    rating: 5,
    text: "Very professional clinic with modern equipment. Teeth cleaning was thorough. I love my new smile! Will definitely come back for all dental needs.",
    date: "November 2023",
    avatar: "MJ",
  },
  {
    name: "Vikram Desai",
    rating: 5,
    text: "Dr. Drishti is exceptional! Got cosmetic dentistry done and I'm so happy with the results. The team is very attentive and the waiting time is minimal.",
    date: "October 2023",
    avatar: "VD",
  },
];

export const FAQS = [
  {
    q: "Is dental treatment painful?",
    a: "At Parshwa Dental Clinic, we use modern anesthesia techniques and gentle approaches to ensure a virtually pain-free experience. Most patients are surprised at how comfortable their treatment is.",
  },
  {
    q: "Do you accept walk-ins?",
    a: "Yes, we do accept walk-in patients, though scheduling an appointment is recommended to minimize your wait time. You can call, WhatsApp, or use our online booking form.",
  },
  {
    q: "What are clinic timings?",
    a: "We are open Monday to Saturday: 10:00 AM – 1:00 PM and 5:00 PM – 9:00 PM. Sundays are available by appointment only. We also offer emergency dental consultations.",
  },
  {
    q: "How often should I visit the dentist?",
    a: "We recommend a dental check-up and cleaning every 6 months. Regular visits help catch problems early and keep your teeth and gums healthy long-term.",
  },
  {
    q: "Do you offer EMI or payment plans?",
    a: "Yes! We offer flexible payment options for major treatments like implants and braces. Please discuss with our team during your consultation.",
  },
  {
    q: "Are dental X-rays safe?",
    a: "Modern digital X-rays expose patients to very minimal radiation — far less than conventional X-rays. They are completely safe and essential for accurate diagnosis.",
  },
];
