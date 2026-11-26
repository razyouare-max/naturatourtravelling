import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  MessageCircle,
  Users,
} from 'lucide-react';
import { HERO_IMAGE, buildWhatsAppUrl } from '../data/travelData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const [selectedPackage, setSelectedPackage] = useState('2D1N Private Group (4-6 Pax)');
  const [tripDate, setTripDate] = useState('');
  const [participants, setParticipants] = useState('4');

  const handleQuickConsult = (e: FormEvent) => {
    e.preventDefault();
    const pax = Number(participants) > 0 ? Number(participants) : 4;
    const dateLabel = tripDate.trim() ? tripDate : 'Belum ditentukan';
    const message = `Halo Admin Natura Tour & Travel Batam! Saya tertarik paket wisata di website dan ingin konsultasi/booking.\nPilihan Paket: ${selectedPackage}\nTanggal Trip: ${dateLabel}\nJumlah Wisatawan: ${pax} Orang`;
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="beranda" className="relative pb-6">
      {/* Centered Cinematic Hero matching naturatravel.netlify.app structure with bright daylight clarity */}
      <div className="relative min-h-[540px] sm:min-h-[580px] lg:min-h-[630px] flex items-center justify-center pt-8 pb-24 sm:pb-28 bg-sky-900 overflow-hidden">
        <ResilientImage
          src={HERO_IMAGE}
          alt="Pemandangan cerah tugu ikonik Welcome to Batam di Kota Batam, Kepulauan Riau"
          fallbackTitle="Welcome to Batam — Natura Tour & Travel"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Balanced luminous coastal scrim keeping the sky and greenery vibrant while preserving crisp white text legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-sky-950/65 via-sky-900/55 to-sky-950/80"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-5 sm:space-y-6">
          <div aria-hidden="true" className="h-4 sm:h-5" />

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.14] max-w-4xl mx-auto min-h-[4.25rem] sm:min-h-[6.875rem] lg:min-h-[8rem] flex items-center justify-center [text-wrap:balance] drop-shadow-sm">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-teal-200 to-amber-200">
              Natura Tour &amp; Travel
            </span>
          </h1>

          <div
            aria-hidden="true"
            className="h-[4.5rem] sm:h-[4.25rem] pb-2"
          />

          {/* 2 Centered CTA Buttons — full-width stacked on mobile, inline on sm+ */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-md sm:max-w-none mx-auto">
            <a
              href="#paket"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-950/30 transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <span>Lihat Paket Wisata</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 border border-emerald-400/50 shadow-lg shadow-emerald-950/30 transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Chat Admin via WhatsApp</span>
            </a>
          </div>

          {/* 4-column Trust Row inside Hero */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto pt-6 border-t border-white/20 text-left text-xs text-sky-50">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
              <span>100% Trip Private</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
              <span>Mobil AC Bersih &amp; Nyaman</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
              <span>Rute Wisata Fleksibel</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
              <span>Driver Lokal Ramah</span>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Floating Quick-Consult Bar (mirrors naturatravel.netlify.app signature bar) */}
      <div className="-mt-12 sm:-mt-16 relative z-20 max-w-5xl mx-auto px-4 sm:px-6">
        <form
          onSubmit={handleQuickConsult}
          className="bg-white rounded-2xl sm:rounded-3xl shadow-xl shadow-sky-950/10 border border-sky-100 p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center"
        >
          <div className="px-3 py-2 rounded-xl hover:bg-sky-50/60 transition-colors border-b sm:border-b-0 lg:border-r border-sky-100">
            <label
              htmlFor="hero-package"
              className="text-xs font-semibold text-sky-700 block mb-1"
            >
              Pilihan Paket
            </label>
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-sky-500 shrink-0" aria-hidden="true" />
              <select
                id="hero-package"
                value={selectedPackage}
                onChange={(e) => setSelectedPackage(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="2D1N Private Group (4-6 Pax)">2D1N (4–6 Orang)</option>
                <option value="2D1N Rombongan (Max 14 Pax)">2D1N (Maks 14 Orang)</option>
                <option value="Paket Custom / All-In">Paket All-In (Request)</option>
              </select>
            </div>
          </div>

          <div className="px-3 py-2 rounded-xl hover:bg-sky-50/60 transition-colors border-b sm:border-b-0 lg:border-r border-sky-100">
            <label htmlFor="hero-date" className="text-xs font-semibold text-sky-700 block mb-1">
              Tanggal Trip
            </label>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-sky-500 shrink-0" aria-hidden="true" />
              <input
                id="hero-date"
                type="date"
                value={tripDate}
                onChange={(e) => setTripDate(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-800 focus:outline-none"
              />
            </div>
          </div>

          <div className="px-3 py-2 rounded-xl hover:bg-sky-50/60 transition-colors border-b sm:border-b-0 lg:border-r border-sky-100">
            <label htmlFor="hero-pax" className="text-xs font-semibold text-sky-700 block mb-1">
              Jumlah Wisatawan
            </label>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <input
                id="hero-pax"
                type="number"
                min={1}
                max={100}
                value={participants}
                onChange={(e) => setParticipants(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-800 tabular-nums focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 shadow-md shadow-sky-600/20 transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Booking via WhatsApp</span>
          </button>
        </form>
      </div>
    </section>
  );
}
