"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dumbbell,
  Users,
  Zap,
  CheckCircle2,
  Instagram,
  Facebook,
  MapPin,
  Phone,
  Menu,
  X
} from 'lucide-react';

// --- DICTIONARY ---
const dicts = {
  de: {
    nav: ["Home", "Kurse", "Preise", "Kontakt"],
    hero: { h1: "EROBERE DEINEN KÖRPER", p: "High-End Fitness im Herzen von Berlin. Werde die beste Version deiner selbst.", cta: "Jetzt Starten" },
    features: "Warum wir?",
    pricing: { title: "Wähle dein Abo", starter: "Starter", pro: "Professional", monthly: "Monat" },
    contact: { title: "Melde dich an", name: "Name", date: "Wunschdatum", btn: "Termin reservieren" }
  },
  en: {
    nav: ["Home", "Classes", "Pricing", "Contact"],
    hero: { h1: "CONQUER YOUR BODY", p: "High-end fitness in the heart of Berlin. Become the best version of yourself.", cta: "Get Started" },
    features: "Why Us?",
    pricing: { title: "Choose Your Plan", starter: "Starter", pro: "Professional", monthly: "Month" },
    contact: { title: "Join the Club", name: "Full Name", date: "Preferred Date", btn: "Book Appointment" }
  }
};

export default function FitnessOnePager({ params }: { params: { lang: string } }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const d = dicts[lang];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
      <div className="bg-zinc-950 text-white selection:bg-orange-500 font-sans overflow-x-hidden">

        {/* --- RESPONSIVE NAVBAR --- */}
        <nav className="fixed w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="text-2xl font-black italic tracking-tighter text-orange-500">POWER<span className="text-white">HUB</span></div>

            {/* Desktop Nav */}
            <div className="hidden md:flex gap-8 font-bold uppercase text-sm tracking-widest">
              {d.nav.map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-orange-500 transition">{item}</a>
              ))}
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden p-2 text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-black border-b border-white/10 overflow-hidden"
                >
                  <div className="flex flex-col p-6 gap-6 font-bold uppercase text-sm tracking-widest text-center">
                    {d.nav.map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-orange-500 transition">
                          {item}
                        </a>
                    ))}
                  </div>
                </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* --- HERO SECTION --- */}
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-transparent z-0" />
          <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10 text-center px-6 max-w-5xl"
          >
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-black italic leading-[0.9] mb-8 tracking-tighter">
              {d.hero.h1}
            </h1>
            <p className="text-zinc-400 text-lg md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed">
              {d.hero.p}
            </p>
            <button className="bg-orange-600 hover:bg-orange-500 text-white font-black px-8 py-4 md:px-12 md:py-5 text-lg md:text-xl uppercase skew-x-[-12deg] transition-all active:scale-95">
              <span className="inline-block skew-x-[12deg]">{d.hero.cta}</span>
            </button>
          </motion.div>
        </section>

        {/* --- FEATURES --- */}
        <section id="kurse" className="py-20 md:py-24 px-6 bg-zinc-900/50">
          <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-6xl font-black uppercase italic">{d.features}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
            <FeatureCard icon={<Zap size={40}/>} title="Personal Training" desc="1-on-1 sessions with pros." />
            <FeatureCard icon={<Users size={40}/>} title="Group Classes" desc="Yoga, HIIT, and more." />
            <FeatureCard icon={<Dumbbell size={40}/>} title="Modern Equipment" desc="Premium machines only." />
          </div>
        </section>

        {/* --- PRICING --- */}
        <section id="preise" className="py-20 md:py-24 px-6">
          <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-6xl font-black uppercase italic">{d.pricing.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Starter Plan */}
            <div className="p-8 md:p-10 border border-white/10 bg-zinc-900 rounded-3xl hover:border-orange-500 transition group">
              <h3 className="text-xl md:text-2xl font-bold mb-4 uppercase">{d.pricing.starter}</h3>
              <div className="text-4xl md:text-5xl font-black mb-8">29€<span className="text-lg text-zinc-500 font-normal">/{d.pricing.monthly}</span></div>
              <ul className="space-y-4 mb-10 text-zinc-400 text-sm md:text-base">
                <li className="flex gap-2"><CheckCircle2 className="text-orange-500 shrink-0" /> Basic Gym Access</li>
                <li className="flex gap-2"><CheckCircle2 className="text-orange-500 shrink-0" /> Locker Room</li>
              </ul>
              <button className="w-full py-4 border border-white/20 group-hover:bg-white group-hover:text-black font-bold uppercase transition text-sm">Join Now</button>
            </div>
            {/* Pro Plan */}
            <div className="p-8 md:p-10 bg-orange-600 rounded-3xl relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-black text-white text-[10px] px-2 py-1 font-black uppercase tracking-tighter">Most Popular</div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 uppercase">{d.pricing.pro}</h3>
              <div className="text-4xl md:text-5xl font-black mb-8">59€<span className="text-lg text-orange-200 font-normal">/{d.pricing.monthly}</span></div>
              <ul className="space-y-4 mb-10 text-sm md:text-base">
                <li className="flex gap-2 font-medium"><CheckCircle2 className="shrink-0" /> All Gym Access</li>
                <li className="flex gap-2 font-medium"><CheckCircle2 className="shrink-0" /> Personal Trainer</li>
                <li className="flex gap-2 font-medium"><CheckCircle2 className="shrink-0" /> Sauna & SPA</li>
              </ul>
              <button className="w-full py-4 bg-black text-white font-bold uppercase hover:bg-zinc-800 transition text-sm">Join Now</button>
            </div>
          </div>
        </section>

        {/* --- CONTACT / BOOKING --- */}
        <section id="kontakt" className="py-20 md:py-24 px-6 bg-zinc-900/30">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black uppercase italic mb-4">{d.contact.title}</h2>
            </div>
            <form className="space-y-4 bg-black p-6 md:p-8 rounded-3xl border border-white/5">
              <input type="text" placeholder={d.contact.name} className="w-full p-4 bg-zinc-900 border border-white/10 rounded-xl focus:border-orange-500 outline-none text-sm" />
              <input type="email" placeholder="Email" className="w-full p-4 bg-zinc-900 border border-white/10 rounded-xl focus:border-orange-500 outline-none text-sm" />
              <input type="date" className="w-full p-4 bg-zinc-900 border border-white/10 rounded-xl focus:border-orange-500 outline-none text-sm" />
              <button className="w-full py-4 md:py-5 bg-orange-600 hover:bg-orange-500 font-black uppercase tracking-widest transition shadow-lg shadow-orange-600/20 text-sm md:text-base">
                {d.contact.btn}
              </button>
            </form>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="py-12 border-t border-white/5 px-6 bg-black">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-2xl font-black italic tracking-tighter text-orange-500">POWER<span className="text-white">HUB</span></div>
            <div className="flex gap-8 text-zinc-500">
              <Instagram className="hover:text-white cursor-pointer transition" />
              <Facebook className="hover:text-white cursor-pointer transition" />
              <Phone className="hover:text-white cursor-pointer transition" />
              <MapPin className="hover:text-white cursor-pointer transition" />
            </div>
            <p className="text-zinc-600 text-xs md:text-sm text-center">© 2026 PowerHub Berlin. Impressum | Datenschutz</p>
          </div>
        </footer>

      </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
      <motion.div
          whileHover={{ y: -10 }}
          className="p-8 md:p-10 bg-zinc-900/80 border border-white/5 rounded-3xl hover:border-orange-500/50 transition text-center sm:text-left"
      >
        <div className="text-orange-500 mb-6 flex justify-center sm:justify-start">{icon}</div>
        <h3 className="text-lg md:text-xl font-bold mb-4 uppercase">{title}</h3>
        <p className="text-zinc-500 text-sm md:text-base leading-relaxed">{desc}</p>
      </motion.div>
  );
}