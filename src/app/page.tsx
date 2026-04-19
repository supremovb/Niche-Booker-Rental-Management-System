'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Calendar, FileText, Users, Shield, Zap, BarChart3,
  ArrowRight, Check, Star, Menu, X, ChevronRight
} from 'lucide-react';
import { useState } from 'react';

const features = [
  { icon: Calendar, title: 'Visual Calendar', desc: 'See item availability at a glance with our interactive calendar. No more double-bookings.' },
  { icon: FileText, title: 'PDF Invoices', desc: 'Generate professional invoices instantly. Send them directly to your customers.' },
  { icon: Users, title: 'Customer Portal', desc: 'Let clients view their rental history, upcoming bookings, and invoices online.' },
  { icon: Shield, title: 'Smart Inventory', desc: 'Track every item with real-time status updates. Know what\'s available, rented, or in maintenance.' },
  { icon: Zap, title: 'Instant Booking', desc: 'Create rentals in seconds with our streamlined workflow. Auto-calculate rates and totals.' },
  { icon: BarChart3, title: 'Analytics', desc: 'Revenue dashboards, customer insights, and rental trends to grow your business.' },
];

const pricing = [
  { name: 'Starter', price: 'Free', period: 'forever', features: ['Up to 20 items', '50 rentals/month', 'Basic calendar', 'PDF invoices', 'Email support'], popular: false },
  { name: 'Professional', price: '$29', period: '/month', features: ['Unlimited items', 'Unlimited rentals', 'Advanced calendar', 'Customer portal', 'Priority support', 'Analytics dashboard', 'Custom branding'], popular: true },
  { name: 'Enterprise', price: '$79', period: '/month', features: ['Everything in Pro', 'Multi-location', 'API access', 'Team accounts', 'Dedicated support', 'Custom integrations', 'SLA guarantee'], popular: false },
];

const testimonials = [
  { name: 'Sarah Johnson', role: 'Events Pro LLC', text: 'Niche-Booker replaced our spreadsheets and saved us 10+ hours per week. The calendar view is a game-changer!' },
  { name: 'Mike Chen', role: 'BuildRight Construction', text: 'Finally, software built for rental businesses. Our customers love the portal and we love the invoicing.' },
  { name: 'Emily Rodriguez', role: 'Emily R Photography', text: 'I can see exactly what gear is available and when. No more accidental double-bookings. Highly recommend!' },
];

export default function LandingPage() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-950/80 border-b border-gray-200/50 dark:border-gray-800/50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">NB</span>
            </div>
            <span className="font-bold text-xl gradient-text">Niche-Booker</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-600 dark:text-gray-400 hover:text-indigo-500 transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-gray-600 dark:text-gray-400 hover:text-indigo-500 transition-colors">Pricing</a>
            <a href="#testimonials" className="text-sm text-gray-600 dark:text-gray-400 hover:text-indigo-500 transition-colors">Testimonials</a>
            <Link href="/login" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-500 transition-colors">Sign In</Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
            >
              Get Started Free
            </Link>
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2">
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 px-4 py-4 space-y-3"
          >
            <a href="#features" onClick={() => setMobileMenu(false)} className="block text-sm py-2">Features</a>
            <a href="#pricing" onClick={() => setMobileMenu(false)} className="block text-sm py-2">Pricing</a>
            <a href="#testimonials" onClick={() => setMobileMenu(false)} className="block text-sm py-2">Testimonials</a>
            <Link href="/login" onClick={() => setMobileMenu(false)} className="block text-sm py-2">Sign In</Link>
            <Link href="/dashboard" className="block w-full px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-medium text-center">
              Get Started Free
            </Link>
          </motion.div>
        )}
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-6"
            >
              <Zap size={14} />
              Built for rental businesses
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight"
            >
              Stop using spreadsheets.{' '}
              <span className="gradient-text">Start growing</span> your rental business.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            >
              The all-in-one rental management platform for party supplies, construction tools, camera gear, and more.
              Track availability, generate invoices, and delight your customers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/dashboard"
                className="group px-6 py-3 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 flex items-center gap-2"
              >
                Start Free Trial
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#features"
                className="px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center gap-2"
              >
                See Features
                <ChevronRight size={18} />
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-4 text-sm text-gray-500 flex flex-wrap items-center justify-center gap-4"
            >
              <span className="flex items-center gap-1"><Check size={14} className="text-emerald-500" /> Free forever plan</span>
              <span className="flex items-center gap-1"><Check size={14} className="text-emerald-500" /> No credit card</span>
              <span className="flex items-center gap-1"><Check size={14} className="text-emerald-500" /> Setup in 2 min</span>
            </motion.p>
          </div>

          {/* Dashboard preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-16 max-w-5xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl bg-gray-100 dark:bg-gray-900 p-2">
              <div className="flex items-center gap-2 px-3 py-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="flex-1 text-center text-xs text-gray-400">niche-booker.com/dashboard</div>
              </div>
              <div className="bg-white dark:bg-gray-950 rounded-lg p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: 'Active Rentals', value: '24', color: 'text-blue-500' },
                    { label: 'Revenue', value: '$12,450', color: 'text-emerald-500' },
                    { label: 'Items', value: '156', color: 'text-indigo-500' },
                    { label: 'Customers', value: '89', color: 'text-amber-500' },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + i * 0.1 }}
                      className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800"
                    >
                      <p className="text-xs text-gray-500">{stat.label}</p>
                      <p className={`text-xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 28 }, (_, i) => (
                    <div
                      key={i}
                      className={`h-8 rounded text-xs flex items-center justify-center ${
                        i % 5 === 0
                          ? 'bg-rose-100 dark:bg-rose-900/30 text-rose-600'
                          : i % 3 === 0
                          ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600'
                          : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600'
                      }`}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-sm font-medium text-indigo-500 mb-2">FEATURES</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-4xl font-bold">Everything you need to manage rentals</motion.h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-800 transition-all group hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 mb-4 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-sm font-medium text-indigo-500 mb-2">PRICING</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-4xl font-bold">Simple, transparent pricing</motion.h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricing.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -4 }}
                className={`relative p-6 rounded-2xl border ${plan.popular ? 'border-indigo-500 shadow-xl shadow-indigo-500/10 bg-white dark:bg-gray-950' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-500 text-white text-xs font-medium">Most Popular</div>
                )}
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Check size={16} className="text-indigo-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard" className={`mt-6 block w-full py-2.5 rounded-xl text-center text-sm font-medium transition-all ${plan.popular ? 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-500/25' : 'border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-sm font-medium text-indigo-500 mb-2">TESTIMONIALS</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-4xl font-bold">Loved by rental businesses</motion.h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }, (_, j) => (
                    <Star key={j} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-indigo-500 to-indigo-700 relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-4xl font-bold text-white">
            Ready to streamline your rental business?
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-4 text-indigo-100 text-lg">
            Join hundreds of businesses already using Niche-Booker. Start free, upgrade when you grow.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-8">
            <Link href="/dashboard" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-indigo-600 font-semibold hover:bg-indigo-50 transition-all shadow-lg">
              Get Started Now
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">NB</span>
                </div>
                <span className="font-bold text-lg">Niche-Booker</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">The smart rental management system for growing businesses.</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#features" className="hover:text-indigo-500 transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-indigo-500 transition-colors">Pricing</a></li>
                <li><Link href="/dashboard" className="hover:text-indigo-500 transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-indigo-500 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-indigo-500 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-indigo-500 transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-indigo-500 transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-indigo-500 transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-indigo-500 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500">
            Â© {new Date().getFullYear()} Niche-Booker. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
