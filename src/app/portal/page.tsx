'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Package, Calendar, Receipt, User, LogOut, Menu, X,
  Clock, CheckCircle2, AlertCircle, Download, FileText,
  DollarSign, ChevronRight
} from 'lucide-react';
import StatusBadge from '@/components/StatusBadge';
import { demoCustomers, getDemoRentalsWithDetails, getDemoInvoicesWithDetails } from '@/lib/demo-data';
import { format, parseISO } from 'date-fns';
import { generateInvoicePDF } from '@/lib/pdf';

const tabs = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'rentals', label: 'My Rentals', icon: Package },
  { id: 'invoices', label: 'Invoices', icon: Receipt },
];

export default function PortalPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileNav, setMobileNav] = useState(false);

  // Simulate logged-in customer (Sarah Johnson)
  const customer = demoCustomers[0];
  const allRentals = getDemoRentalsWithDetails().filter(r => r.customer_id === customer.id);
  const allInvoices = getDemoInvoicesWithDetails().filter(i => i.customer_id === customer.id);

  const activeRentals = allRentals.filter(r => r.status === 'active' || r.status === 'pending');
  const pastRentals = allRentals.filter(r => r.status === 'completed' || r.status === 'cancelled');

  return (
    <div className="min-h-screen bg-background">
      {/* Portal Header */}
      <header className="bg-surface border-b border-border sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">NB</span>
            </div>
            <span className="font-bold text-lg gradient-text hidden sm:inline">Niche-Booker</span>
            <span className="text-xs text-muted ml-2 hidden sm:inline px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">Customer Portal</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                {customer.name[0]}
              </div>
              <span className="text-sm font-medium">{customer.name}</span>
            </div>
            <Link
              href="/"
              className="p-2 rounded-lg hover:bg-surface-hover transition-colors text-muted"
            >
              <LogOut size={18} />
            </Link>
            <button onClick={() => setMobileNav(!mobileNav)} className="sm:hidden p-2">
              {mobileNav ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-surface border border-border hover:bg-surface-hover'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Welcome card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-primary to-indigo-600 rounded-2xl p-6 text-white relative overflow-hidden"
            >
              <div className="absolute right-0 top-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
              <div className="absolute right-20 bottom-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2" />
              <div className="relative">
                <h1 className="text-2xl font-bold mb-2">Welcome back, {customer.name.split(' ')[0]}!</h1>
                <p className="text-indigo-100">Here&apos;s a summary of your rental activity.</p>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Active Rentals', value: activeRentals.length, icon: Package, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                { label: 'Total Rentals', value: customer.total_rentals, icon: FileText, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
                { label: 'Total Spent', value: `$${customer.total_spent.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                { label: 'Pending Invoices', value: allInvoices.filter(i => i.status === 'sent').length, icon: Receipt, color: 'text-amber-500', bg: 'bg-amber-500/10' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card rounded-2xl border border-border p-4"
                >
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center ${stat.color} mb-3`}>
                    <stat.icon size={20} />
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Current rentals */}
            {activeRentals.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card rounded-2xl border border-border overflow-hidden"
              >
                <div className="p-5 border-b border-border flex items-center justify-between">
                  <h2 className="font-semibold">Current Rentals</h2>
                  <button onClick={() => setActiveTab('rentals')} className="text-sm text-primary hover:text-primary-dark flex items-center gap-1">
                    View all <ChevronRight size={14} />
                  </button>
                </div>
                <div className="divide-y divide-border">
                  {activeRentals.map(rental => (
                    <div key={rental.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Package size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{rental.item.name}</p>
                        <p className="text-xs text-muted">
                          {format(parseISO(rental.start_date), 'MMM dd')} - {format(parseISO(rental.end_date), 'MMM dd, yyyy')}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="text-sm font-medium">${rental.total_amount}</p>
                        <StatusBadge status={rental.status} size="sm" />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* Rentals Tab */}
        {activeTab === 'rentals' && (
          <div className="space-y-6">
            {activeRentals.length > 0 && (
              <div>
                <h2 className="font-semibold mb-3 flex items-center gap-2">
                  <Clock size={16} className="text-blue-500" />
                  Active & Upcoming
                </h2>
                <div className="space-y-3">
                  {activeRentals.map((rental, i) => (
                    <motion.div
                      key={rental.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-card rounded-2xl border border-border p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Package size={22} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{rental.item.name}</p>
                        <p className="text-sm text-muted">
                          {format(parseISO(rental.start_date), 'MMM dd')} → {format(parseISO(rental.end_date), 'MMM dd, yyyy')} · Qty: {rental.quantity}
                        </p>
                        {rental.notes && <p className="text-xs text-muted mt-1 italic">{rental.notes}</p>}
                      </div>
                      <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                        <span className="text-lg font-bold">${rental.total_amount}</span>
                        <StatusBadge status={rental.status} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {pastRentals.length > 0 && (
              <div>
                <h2 className="font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  Past Rentals
                </h2>
                <div className="space-y-3">
                  {pastRentals.map((rental, i) => (
                    <motion.div
                      key={rental.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-card rounded-2xl border border-border p-4 flex flex-col sm:flex-row sm:items-center gap-4 opacity-75 hover:opacity-100 transition-opacity"
                    >
                      <div className="w-12 h-12 rounded-xl bg-surface-hover flex items-center justify-center text-muted shrink-0">
                        <Package size={22} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{rental.item.name}</p>
                        <p className="text-sm text-muted">
                          {format(parseISO(rental.start_date), 'MMM dd')} → {format(parseISO(rental.end_date), 'MMM dd, yyyy')} · Qty: {rental.quantity}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                        <span className="text-lg font-bold">${rental.total_amount}</span>
                        <StatusBadge status={rental.status} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Invoices Tab */}
        {activeTab === 'invoices' && (
          <div className="space-y-4">
            <h2 className="font-semibold flex items-center gap-2">
              <Receipt size={16} className="text-primary" />
              Your Invoices
            </h2>
            {allInvoices.map((invoice, i) => (
              <motion.div
                key={invoice.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-2xl border border-border p-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Receipt size={22} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium">{invoice.invoice_number}</p>
                      <StatusBadge status={invoice.status} size="sm" />
                    </div>
                    <p className="text-sm text-muted">{invoice.rental.item.name}</p>
                    <p className="text-xs text-muted">
                      Issued: {format(parseISO(invoice.created_at), 'MMM dd, yyyy')} · Due: {format(parseISO(invoice.due_date), 'MMM dd, yyyy')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-xl font-bold">${invoice.total.toFixed(2)}</p>
                      <p className="text-xs text-muted">incl. tax ${invoice.tax.toFixed(2)}</p>
                    </div>
                    <button
                      onClick={() => {
                        const doc = generateInvoicePDF(invoice);
                        doc.save(`${invoice.invoice_number}.pdf`);
                      }}
                      className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      title="Download PDF"
                    >
                      <Download size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
