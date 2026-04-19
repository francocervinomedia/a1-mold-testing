// ==============================================================
// HOME SERVICE LANDING — TEMPLATE BASE PERSONALIZABLE
// Hecho para: Fran — Paid Media Consultant
// Uso: Copiar en src/pages/ o src/components/ de tu proyecto Vite
// Dependencias: React, lucide-react, TailwindCSS
// ==============================================================
//
// CÓMO EDITAR PARA CADA CLIENTE:
// 1. Abrí este archivo
// 2. Modificá el objeto CLIENT_CONFIG más abajo
// 3. Cambiá logo, colores, textos, fotos
// 4. Subí a Vercel/Netlify con `npm run build`
// Listo — 10 minutos por cliente.
// ==============================================================

import { useState } from 'react';
import {
  Phone,
  Mail,
  CheckCircle,
  AlertTriangle,
  Zap,
  Clock,
  ArrowRight,
  TrendingUp,
  Shield,
  Star,
  MapPin,
  ChevronDown,
} from 'lucide-react';

// ╔══════════════════════════════════════════════════════════════╗
// ║                     CONFIG DEL CLIENTE                      ║
// ║   TODO LO QUE CAMBIA DE CLIENTE A CLIENTE ESTÁ AQUÍ ABAJO  ║
// ╚══════════════════════════════════════════════════════════════╝

const CLIENT_CONFIG = {
  // --- DATOS BÁSICOS ---
  businessName: 'A1 Mold Testing & Remediation',
  tagline: 'Trusted Experts Since 2001',
  location: 'Lincoln & Omaha, NE',
  phone: '(402) 474-6653',
  email: 'dbayne@a1moldtesting.com',
  ownerName: 'Dave Bayne',

  // --- BRANDING ---
  logoUrl:
    'https://lirp.cdn-website.com/f74e47b9/dms3rep/multi/opt/logo-trans-medium-1920w.png', // Dejalo vacío para el fallback de texto
  primaryColor: '#003366', // Azul marino corporativo (confianza)
  primaryColorDark: '#002244', // Azul más oscuro para hover
  accentColor: '#2E7D32', // Verde oscuro para contrastes y checks de auditoría

  // --- HERO SECTION ---
  heroImage:
    'https://i.ibb.co/CKv5fYLc/Chat-GPT-Image-18-abr-2026-09-21-29-p-m.png', // Mantenemos la foto de remediación de alta calidad
  heroHeadline: 'Certified Mold Testing & Remediation in Nebraska.',
  heroSubheadline:
    'ACAC-certified specialists led by Dave Bayne. We identify hidden mold, moisture intrusion, and indoor air quality issues to keep your home safe.',
  heroBadge: '📍 Serving Lincoln & Omaha | 25+ Years in Business',

  // ── AUDIT SECTION (el gancho de tu pitch) ──────────────────────
  // Personalizá esto con lo que encontraste en la web del cliente.
  // Es la sección MÁS importante para convertir — les mostrás que hiciste la tarea.
  auditTitle: 'Ad Spend Efficiency Audit',
  auditSubtitle:
    'You are running ~200 active Google Ads, but your conversion infrastructure is outdated.',
  auditItems: [
    {
      severity: 'critical',
      title: 'Massive Ad Spend Leak (200+ Ads)',
      detail:
        'You are paying for hundreds of Google Ad clicks and sending them to a website built on outdated architecture. High-intent traffic is bouncing because the site feels like it is from 2005, not a modern, secure contractor.',
      icon: 'alert',
    },
    {
      severity: 'warning',
      title: 'Hidden Authority & Certifications',
      detail:
        "Your biggest selling points—Dave Bayne's 20 years of field experience and your ACAC certification—are buried. Panicked users don't scroll to find this; they need to see it in the first 3 seconds to trust you.",
      icon: 'map',
    },
    {
      severity: 'warning',
      title: 'Friction in the Contact Funnel',
      detail:
        'When someone suspects toxic mold, they need an immediate, frictionless way to call you. Your current setup forces users to navigate a dated layout instead of pushing them to a sticky "Tap-to-Call" button.',
      icon: 'zap',
    },
  ],

  // ── SOLUCIÓN (lo que ofrecés vos) ──────────────────────────────
  // ── SOLUCIÓN (Personalizada con Data de Ads) ───────────────────
  solutionTitle: 'The Enterprise Conversion Funnel You Need',
  solutionSubtitle:
    'Stop bleeding budget on a dated website. Start maximizing the ROI of your 200+ ads.',
  solutionItems: [
    {
      title: 'Modern, Trust-Building Architecture',
      description:
        'We upgrade your digital presence to match the quality of your ACAC-certified work. A modern design instantly communicates safety and professionalism to homeowners.',
      stat: '100%',
      statLabel: 'brand trust',
    },
    {
      title: 'Direct-Response Ad Funnels',
      description:
        'Instead of sending 200 ads to a generic homepage, we route them to high-speed landing pages designed with one goal: making the phone ring immediately.',
      stat: '2x',
      statLabel: 'conversion lift',
    },
    {
      title: 'Front-and-Center Social Proof',
      description:
        'We weaponize your 25+ years in business and your 4.7 Google Rating, making them the very first thing every paid click sees.',
      stat: '25+',
      statLabel: 'years highlighted',
    },
  ],

  // ── TRUST / SOCIAL PROOF ───────────────────────────────────────
  stats: [
    { value: '25+', label: 'Years in Business' },
    { value: '4.7⭐', label: 'Google Reviews' },
    { value: 'ACAC', label: 'Certified Experts' },
    { value: 'NE', label: 'Lincoln & Omaha' },
  ],
  certifications: [
    'ACAC Certified Personnel',
    'Professional Mold Testing',
    'Indoor Air Quality Experts',
    'Water Damage Cleanup',
  ],

  // ── CTA FINAL ──────────────────────────────────────────────────
  ctaHeadline: 'Stop Wasting Clicks on an Outdated Website.',
  ctaBody:
    "A1 Mold Testing has the authority and the ad budget, but you are lacking the modern infrastructure to convert it. Let's fix your funnel and dominate Nebraska.",
  ctaButtonText: 'Claim Your Strategy Call',
  ctaSecondaryText: 'Or reply directly to coordinate:',

  // ── FAQ ────────────────────────────────────────────────────────
  faqItems: [
    {
      q: 'Why is my current website hurting my Google Ads?',
      a: "Modern consumers judge a company's credibility by its website design within milliseconds. A dated site creates subconscious friction, causing high-intent users to bounce and call a competitor with a cleaner digital presence.",
    },
    {
      q: 'Do I need to replace my whole website?',
      a: 'Not necessarily. We can deploy these high-performance, standalone landing pages specifically for your 200+ Google Ads, acting as a dedicated net to capture that paid traffic efficiently.',
    },
    {
      q: 'How does highlighting Dave Bayne and the ACAC certification help?',
      a: 'In the mold industry, trust is everything. Highlighting verified credentials and the founder\'s 20+ years of experience immediately separates you from "fly-by-night" contractors and justifies premium pricing.',
    },
  ],
};

// ╔══════════════════════════════════════════════════════════════╗
// ║              FIN CONFIG — NO TOCAR ABAJO                    ║
// ╚══════════════════════════════════════════════════════════════╝

// Helpers
const hex = (color, alpha = 1) => {
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const severityConfig = {
  critical: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    badge: 'bg-red-100 text-red-700',
    badgeText: 'Critical',
    iconColor: 'text-red-500',
  },
  warning: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700',
    badgeText: 'Needs Fix',
    iconColor: 'text-amber-500',
  },
  info: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700',
    badgeText: 'Improvement',
    iconColor: 'text-blue-500',
  },
};

const AuditIcon = ({ icon, className }) => {
  const props = { size: 22, className };
  if (icon === 'alert') return <AlertTriangle {...props} />;
  if (icon === 'zap') return <Zap {...props} />;
  if (icon === 'map') return <MapPin {...props} />;
  if (icon === 'shield') return <Shield {...props} />;
  return <AlertTriangle {...props} />;
};

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-gray-900 text-base">{q}</span>
        <ChevronDown
          size={18}
          className={`text-gray-400 flex-shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="px-6 pb-4 bg-white">
          <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
};

export default function HomeServiceLanding() {
  const c = CLIENT_CONFIG;
  const primary = c.primaryColor;
  const accent = c.accentColor;

  return (
    <div className="w-full min-h-screen bg-white font-sans antialiased">
      {/* ─── TOP BAR ──────────────────────────────────────────── */}
      <div
        className="w-full py-2 px-6 text-center text-white text-sm font-medium"
        style={{ backgroundColor: accent }}
      >
        {c.heroBadge}
      </div>

      {/* ─── HEADER ───────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 min-w-0">
            {c.logoUrl ? (
              <img
                src={c.logoUrl}
                alt={c.businessName}
                className="h-16 w-auto object-contain md:h-20 flex-shrink-0"
              />
            ) : (
              <div
                className="h-10 px-4 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: primary }}
              >
                <span className="text-white font-bold text-sm tracking-tight">
                  {c.businessName
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 3)}
                </span>
              </div>
            )}
            <div className="min-w-0">
              <p className="font-semibold text-gray-900 text-sm leading-tight truncate">
                {c.businessName}
              </p>
              <p className="text-xs text-gray-400 truncate hidden sm:block">
                {c.location}
              </p>
            </div>
          </div>

          {/* Nav derecha */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${c.phone}`}
              className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              <Phone size={16} />
              {c.phone}
            </a>
            <a
              href="#audit"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: accent, color: 'white' }}
            >
              <span>See Your Audit</span>
            </a>
          </div>
        </div>
      </header>

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[560px] flex items-center overflow-hidden">
        {/* Imagen de fondo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${c.heroImage})` }}
        />
        {/* Overlay degradado */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(105deg, ${hex(
              primary,
              0.93
            )} 0%, ${hex(primary, 0.75)} 55%, ${hex(primary, 0.3)} 100%)`,
          }}
        />

        <div className="relative max-w-6xl mx-auto px-6 py-20 w-full">
          <div className="max-w-2xl">
            {/* Trust pill */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 mb-6">
              <Shield size={14} className="text-white/80" />
              <span className="text-white/90 text-xs font-medium">
                {c.tagline}
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
              {c.heroHeadline}
            </h2>
            <p className="text-lg text-white/85 leading-relaxed mb-8 max-w-xl">
              {c.heroSubheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${c.phone}`}
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl text-white font-bold text-base transition-transform hover:scale-[1.02] shadow-lg"
                style={{ backgroundColor: accent }}
              >
                <Phone size={20} />
                Call Now: {c.phone}
              </a>
              <a
                href="#audit"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/15 backdrop-blur-sm border border-white/30 text-white font-semibold text-base hover:bg-white/25 transition-colors"
              >
                See What We Found
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ────────────────────────────────────────── */}
      <section
        className="border-y"
        style={{
          borderColor: hex(primary, 0.15),
          backgroundColor: hex(primary, 0.04),
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x divide-gray-200">
            {c.stats.map((s) => (
              <div key={s.label} className="text-center px-4 py-1">
                <p className="text-2xl font-bold" style={{ color: primary }}>
                  {s.value}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AUDIT SECTION ────────────────────────────────────── */}
      <section id="audit" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="max-w-2xl mb-12">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
              style={{ backgroundColor: hex(accent, 0.1), color: accent }}
            >
              <AlertTriangle size={13} />
              SITE AUDIT
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {c.auditTitle}
            </h2>
            <p className="text-gray-500 text-lg">{c.auditSubtitle}</p>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 gap-4">
            {c.auditItems.map((item, i) => {
              const s = severityConfig[item.severity];
              return (
                <div
                  key={i}
                  className={`${s.bg} ${s.border} border rounded-2xl p-6`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`mt-0.5 flex-shrink-0 ${s.iconColor}`}>
                      <AuditIcon icon={item.icon} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="font-semibold text-gray-900 text-base">
                          {item.title}
                        </h3>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.badge}`}
                        >
                          {s.badgeText}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Callout */}
          <div
            className="mt-8 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{
              backgroundColor: hex(primary, 0.07),
              border: `1px solid ${hex(primary, 0.2)}`,
            }}
          >
            <div>
              <p className="font-semibold text-gray-900">
                These aren't opinions — these are measurable leaks in your
                funnel.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                We can fix all of the above. Want us to show you exactly how?
              </p>
            </div>
            <a
              href={`tel:${c.phone}`}
              className="flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: primary }}
            >
              Talk to Us
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ─── SOLUTION SECTION ─────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
              style={{ backgroundColor: hex(primary, 0.1), color: primary }}
            >
              <CheckCircle size={13} />
              THE SOLUTION
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {c.solutionTitle}
            </h2>
            <p className="text-gray-500 text-lg">{c.solutionSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {c.solutionItems.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: hex(primary, 0.1) }}
                >
                  <TrendingUp size={22} style={{ color: primary }} />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span
                    className="text-3xl font-bold"
                    style={{ color: primary }}
                  >
                    {item.stat}
                  </span>
                  <span className="text-sm text-gray-400">
                    {item.statLabel}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {c.certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-600"
              >
                <CheckCircle size={14} style={{ color: primary }} />
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Common Questions
            </h2>
            <p className="text-gray-500">
              Everything {c.ownerName} gets asked before every job.
            </p>
          </div>
          <div className="space-y-3">
            {c.faqItems.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA FINAL ────────────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: primary }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 mb-6">
            <Clock size={14} className="text-white/80" />
            <span className="text-white/90 text-xs font-medium">
              Free audit — no obligation
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {c.ctaHeadline}
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            {c.ctaBody}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:francocervino.media@gmail.com?subject=Free Audit Request"
              className="flex items-center gap-3 px-8 py-4 bg-white rounded-xl font-bold text-base transition-transform hover:scale-[1.02] shadow-lg"
              style={{ color: primary }}
            >
              <Mail size={20} />
              {c.ctaButtonText}
            </a>
          </div>

          <p className="text-white/60 text-sm mt-6">
            Questions?{' '}
            <a
              href="mailto:francocervino.media@gmail.com"
              className="text-white underline underline-offset-2 font-semibold"
            >
              Contact Technical Audit Support
            </a>
          </p>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────── */}
      <footer className="bg-[#111111] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-white font-semibold text-sm">{c.businessName}</p>
            <p className="text-gray-400 text-xs mt-1">{c.location}</p>
          </div>
          <div className="flex items-center gap-6 text-xs text-gray-400">
            <a
              href={`tel:${c.phone}`}
              className="flex items-center gap-1.5 hover:text-gray-200"
            >
              <Phone size={13} /> {c.phone}
            </a>
            <span>·</span>
            <a href={`mailto:${c.email}`} className="hover:text-gray-200">
              {c.email}
            </a>
          </div>
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} {c.businessName}
          </p>
        </div>
      </footer>
    </div>
  );
}
