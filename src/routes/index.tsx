import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Zap,
  Shield,
  BarChart3,
  Users,
  ArrowRight,
  CheckCircle2,
  Star,
  Rocket,
  Lock,
  TrendingUp,
  Globe,
  Mail,
  Twitter,
  Github,
  Linkedin,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--navy-900)' }}>
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CtaSection />
      <FooterSection />
    </div>
  )
}

/* ─── Hero ─────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      className="relative overflow-hidden px-4 pt-32 pb-28"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(14,165,233,0.18) 0%, transparent 70%), var(--navy-900)',
      }}
    >
      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(var(--blue-electric) 1px, transparent 1px), linear-gradient(90deg, var(--blue-electric) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-5xl mx-auto text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-8 border"
          style={{
            background: 'rgba(14,165,233,0.1)',
            borderColor: 'rgba(14,165,233,0.3)',
            color: 'var(--blue-bright)',
          }}
        >
          <Rocket size={12} />
          Now in public beta — join 12,000+ teams
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6">
          Ship products{' '}
          <span className="gradient-text">10× faster</span>
          <br />
          without the chaos
        </h1>

        <p
          className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: '#94a3b8' }}
        >
          Streamline your entire workflow — from real-time analytics to automated
          deployments — in a single, unified platform built for modern teams.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#cta"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white blue-glow transition-all hover:scale-105 active:scale-100"
            style={{ background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)' }}
          >
            Start for Free <ArrowRight size={18} />
          </a>
          <a
            href="#features"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold border transition-all hover:bg-white/5"
            style={{ borderColor: 'rgba(255,255,255,0.15)', color: '#cbd5e1' }}
          >
            See how it works
          </a>
        </div>

        {/* Social proof row */}
        <div
          className="mt-14 flex flex-wrap items-center justify-center gap-6 text-sm"
          style={{ color: '#64748b' }}
        >
          {['No credit card required', 'SOC 2 compliant', 'Cancel anytime'].map(
            (item) => (
              <span key={item} className="flex items-center gap-1.5">
                <CheckCircle2 size={14} style={{ color: 'var(--blue-electric)' }} />
                {item}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

/* ─── Features ──────────────────────────────────────────── */
function FeaturesSection() {
  const features = [
    {
      icon: <BarChart3 size={24} />,
      title: 'Real-Time Analytics',
      description:
        'Monitor every metric that matters — user behavior, revenue funnels, and system health — all streaming live to your dashboard.',
    },
    {
      icon: <Zap size={24} />,
      title: 'Zero-Config Automation',
      description:
        'Connect your stack in minutes. Build event-driven workflows without writing a single line of boilerplate code.',
    },
    {
      icon: <Users size={24} />,
      title: 'Collaborative Workspaces',
      description:
        'Invite your entire team, assign granular roles, and co-edit in real time — no merge conflicts, no version chaos.',
    },
    {
      icon: <Shield size={24} />,
      title: 'Enterprise-Grade Security',
      description:
        'End-to-end encryption, SSO via SAML 2.0, audit logs, and SOC 2 Type II certification out of the box.',
    },
    {
      icon: <TrendingUp size={24} />,
      title: 'Scalable Infrastructure',
      description:
        'Auto-scaling compute that handles your Black Friday traffic spike without a single page of runbook.',
    },
    {
      icon: <Globe size={24} />,
      title: 'Global Edge Network',
      description:
        'Deploy to 40+ regions simultaneously. Your users get sub-50ms response times wherever they are.',
    },
  ]

  return (
    <section
      id="features"
      className="py-24 px-4"
      style={{ background: 'var(--navy-800)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p
            className="text-xs font-bold tracking-widest uppercase mb-3"
            style={{ color: 'var(--blue-electric)' }}
          >
            Features
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Everything you need.
            <br />
            <span className="gradient-text">Nothing you don't.</span>
          </h2>
          <p className="max-w-xl mx-auto text-base" style={{ color: '#94a3b8' }}>
            Purpose-built for teams that move fast and need their tooling to keep
            up — not slow them down.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div
      className="p-6 rounded-2xl border transition-all hover:scale-[1.02]"
      style={{
        background: 'rgba(255,255,255,0.03)',
        borderColor: 'rgba(255,255,255,0.07)',
      }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
        style={{
          background: 'rgba(14,165,233,0.12)',
          color: 'var(--blue-electric)',
        }}
      >
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2 text-white">{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>
        {description}
      </p>
    </div>
  )
}

/* ─── Testimonials ───────────────────────────────────────── */
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CTO, Arcline',
      avatar: 'SC',
      avatarColor: '#6366f1',
      stars: 5,
      quote:
        '"We cut our deployment cycle from two weeks to a single afternoon. The automation features alone paid for the entire year in the first month."',
    },
    {
      name: 'Marcus Howell',
      role: 'Head of Engineering, Fluxe',
      avatar: 'MH',
      avatarColor: '#0ea5e9',
      stars: 5,
      quote:
        '"The real-time analytics dashboard replaced three separate tools we were paying for. Our team actually enjoys monitoring now — that\'s a first."',
    },
    {
      name: 'Priya Nair',
      role: 'Founder, Velora',
      avatar: 'PN',
      avatarColor: '#a855f7',
      stars: 5,
      quote:
        '"As a solo founder scaling to a team of 12, I needed infrastructure that grew with me. This platform handled every growth sprint without missing a beat."',
    },
  ]

  return (
    <section className="py-24 px-4" style={{ background: 'var(--navy-900)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p
            className="text-xs font-bold tracking-widest uppercase mb-3"
            style={{ color: 'var(--blue-electric)' }}
          >
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Trusted by teams
            <br />
            <span className="gradient-text">who move fast</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({
  name,
  role,
  avatar,
  avatarColor,
  stars,
  quote,
}: {
  name: string
  role: string
  avatar: string
  avatarColor: string
  stars: number
  quote: string
}) {
  return (
    <div
      className="p-7 rounded-2xl border flex flex-col gap-4"
      style={{
        background: 'linear-gradient(145deg, rgba(14,165,233,0.05) 0%, rgba(255,255,255,0.02) 100%)',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    >
      {/* Stars */}
      <div className="flex gap-0.5">
        {Array.from({ length: stars }).map((_, i) => (
          <Star
            key={i}
            size={14}
            fill="#f59e0b"
            style={{ color: '#f59e0b' }}
          />
        ))}
      </div>

      <p className="text-sm leading-relaxed italic flex-1" style={{ color: '#cbd5e1' }}>
        {quote}
      </p>

      <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
          style={{ background: avatarColor }}
        >
          {avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{name}</p>
          <p className="text-xs" style={{ color: '#64748b' }}>
            {role}
          </p>
        </div>
      </div>
    </div>
  )
}

/* ─── CTA ────────────────────────────────────────────────── */
function CtaSection() {
  return (
    <section
      id="cta"
      className="py-24 px-4"
      style={{ background: 'var(--navy-800)' }}
    >
      <div
        className="max-w-4xl mx-auto rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #0c2040 0%, #0a1628 50%, #0c1e3e 100%)',
          border: '1px solid rgba(14,165,233,0.25)',
          boxShadow: '0 0 80px rgba(14,165,233,0.12)',
        }}
      >
        {/* Glow blob */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full opacity-20 blur-3xl"
          style={{ background: 'var(--blue-electric)' }}
        />

        <div className="relative">
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6"
            style={{ background: 'rgba(14,165,233,0.15)', color: 'var(--blue-bright)' }}
          >
            <Lock size={24} />
          </div>

          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Ready to{' '}
            <span className="gradient-text">take control?</span>
          </h2>
          <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: '#94a3b8' }}>
            Join thousands of teams who replaced their fragmented toolchain with
            one platform that actually works. Start free — upgrade only when you
            need to.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#newsletter"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl font-bold text-white text-lg blue-glow transition-all hover:scale-105 active:scale-100"
              style={{ background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)' }}
            >
              Get Early Access <ArrowRight size={20} />
            </a>
          </div>

          <div
            className="mt-8 flex flex-wrap justify-center gap-8 text-sm"
            style={{ color: '#64748b' }}
          >
            {[
              ['✓', 'Free 14-day trial'],
              ['✓', 'No credit card'],
              ['✓', 'Cancel anytime'],
            ].map(([check, label]) => (
              <span key={label}>
                <span style={{ color: 'var(--blue-electric)' }}>{check}</span>{' '}
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ─────────────────────────────────────────────── */
function FooterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    try {
      const formData = new FormData(e.currentTarget)
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      })
      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <footer
      id="newsletter"
      className="px-4 pt-16 pb-10"
      style={{ background: 'var(--navy-950)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Newsletter */}
        <div
          className="rounded-2xl p-8 md:p-10 mb-14 flex flex-col md:flex-row items-center gap-8"
          style={{
            background: 'rgba(14,165,233,0.07)',
            border: '1px solid rgba(14,165,233,0.18)',
          }}
        >
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <Mail size={18} style={{ color: 'var(--blue-electric)' }} />
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: 'var(--blue-electric)' }}
              >
                Newsletter
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-1">
              Stay ahead of the curve
            </h3>
            <p className="text-sm" style={{ color: '#64748b' }}>
              Product updates, engineering insights, and no spam. Ever.
            </p>
          </div>

          <form
            name="newsletter"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 w-full md:w-auto"
          >
            <input type="hidden" name="form-name" value="newsletter" />
            <p style={{ display: 'none' }}>
              <input name="bot-field" />
            </p>
            <input
              type="email"
              name="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'loading' || status === 'success'}
              className="px-4 py-3 rounded-xl text-sm outline-none w-64 transition-all"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: '#e2e8f0',
              }}
            />
            <button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              className="px-6 py-3 rounded-xl text-sm font-bold text-white whitespace-nowrap transition-all hover:scale-105 active:scale-100 disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)' }}
            >
              {status === 'loading'
                ? 'Subscribing…'
                : status === 'success'
                  ? '✓ Subscribed!'
                  : 'Subscribe'}
            </button>
          </form>

          {status === 'error' && (
            <p className="text-xs mt-1" style={{ color: '#f87171' }}>
              Something went wrong — please try again.
            </p>
          )}
        </div>

        {/* Footer links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="text-lg font-black text-white mb-1">Velocity</div>
            <p className="text-xs leading-relaxed" style={{ color: '#475569' }}>
              The platform for teams
              <br />
              who ship without limits.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#475569' }}>
              Product
            </p>
            <ul className="space-y-2">
              {['Features', 'Pricing', 'Changelog', 'Roadmap'].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: '#64748b' }}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#475569' }}>
              Company
            </p>
            <ul className="space-y-2">
              {['About', 'Blog', 'Careers', 'Contact'].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: '#64748b' }}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#475569' }}>
              Legal
            </p>
            <ul className="space-y-2">
              {['Privacy Policy', 'Terms of Service', 'Security', 'Cookies'].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: '#64748b' }}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)', color: '#475569' }}
        >
          <p>&copy; 2026 Velocity, Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {[
              { Icon: Twitter, label: 'Twitter' },
              { Icon: Github, label: 'GitHub' },
              { Icon: Linkedin, label: 'LinkedIn' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="transition-colors hover:text-white"
                style={{ color: '#475569' }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
