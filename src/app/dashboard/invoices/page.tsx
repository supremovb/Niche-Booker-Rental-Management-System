'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Receipt, Search, Download, Eye, Send, DollarSign, Calendar, User, FileText } from 'lucide-react';
import Modal from '@/components/Modal';
import StatusBadge from '@/components/StatusBadge';
import { getDemoInvoicesWithDetails } from '@/lib/demo-data';
import { InvoiceWithDetails } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { generateInvoicePDF } from '@/lib/pdf';

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState(getDemoInvoicesWithDetails());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceWithDetails | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = inv.invoice_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: invoices.length,
    draft: invoices.filter(i => i.status === 'draft').length,
    sent: invoices.filter(i => i.status === 'sent').length,
    paid: invoices.filter(i => i.status === 'paid').length,
    overdue: invoices.filter(i => i.status === 'overdue').length,
  };

  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.total, 0);
  const totalOutstanding = invoices.filter(i => i.status === 'sent' || i.status === 'overdue').reduce((sum, i) => sum + i.total, 0);

  const handleDownloadPDF = (invoice: InvoiceWithDetails) => {
    const doc = generateInvoicePDF(invoice);
    doc.save(`${invoice.invoice_number}.pdf`);
  };

  const handlePreviewPDF = (invoice: InvoiceWithDetails) => {
    const doc = generateInvoicePDF(invoice);
    const url = doc.output('bloburl') as unknown as string;
    setPreviewUrl(url);
    setShowPreview(true);
  };

  const updateStatus = (id: string, status: InvoiceWithDetails['status']) => {
    setInvoices(invoices.map(inv => inv.id === id ? { ...inv, status } : inv));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold">
            Invoices
          </motion.h1>
          <p className="text-sm text-muted mt-1">Generate and manage invoices</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl border border-border p-5"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-emerald-500/10">
              <DollarSign size={18} className="text-emerald-500" />
            </div>
            <span className="text-sm text-muted">Total Paid</span>
          </div>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">${totalPaid.toLocaleString()}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl border border-border p-5"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-amber-500/10">
              <Receipt size={18} className="text-amber-500" />
            </div>
            <span className="text-sm text-muted">Outstanding</span>
          </div>
          <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">${totalOutstanding.toLocaleString()}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl border border-border p-5"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-indigo-500/10">
              <FileText size={18} className="text-indigo-500" />
            </div>
            <span className="text-sm text-muted">Total Invoices</span>
          </div>
          <p className="text-2xl font-bold">{invoices.length}</p>
        </motion.div>
      </div>

      {/* Status tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(['all', 'draft', 'sent', 'paid', 'overdue'] as const).map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              statusFilter === status
                ? 'bg-primary text-white'
                : 'bg-surface border border-border hover:bg-surface-hover'
            }`}
          >
            {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
            <span className="ml-1.5 text-xs opacity-70">({statusCounts[status]})</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search by invoice number or customer..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-surface border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        />
      </div>

      {/* Invoices table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-surface-hover/50">
                <th className="text-left text-xs font-medium text-muted px-4 py-3">Invoice</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3 hidden sm:table-cell">Customer</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3 hidden md:table-cell">Date</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">Amount</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">Status</th>
                <th className="text-right text-xs font-medium text-muted px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredInvoices.map((invoice, i) => (
                  <motion.tr
                    key={invoice.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className="border-b border-border hover:bg-surface-hover/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <Receipt size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{invoice.invoice_number}</p>
                          <p className="text-xs text-muted">{invoice.rental.item.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <p className="text-sm">{invoice.customer.name}</p>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <p className="text-sm">{format(parseISO(invoice.created_at), 'MMM dd, yyyy')}</p>
                      <p className="text-xs text-muted">Due: {format(parseISO(invoice.due_date), 'MMM dd')}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-bold">${invoice.total.toFixed(2)}</p>
                      <p className="text-xs text-muted">Tax: ${invoice.tax.toFixed(2)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={invoice.status} size="sm" />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handlePreviewPDF(invoice)}
                          className="p-1.5 rounded-lg hover:bg-surface-hover text-muted hover:text-foreground transition-colors"
                          title="Preview PDF"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => handleDownloadPDF(invoice)}
                          className="p-1.5 rounded-lg hover:bg-surface-hover text-muted hover:text-foreground transition-colors"
                          title="Download PDF"
                        >
                          <Download size={14} />
                        </button>
                        {invoice.status === 'draft' && (
                          <button
                            onClick={() => updateStatus(invoice.id, 'sent')}
                            className="p-1.5 rounded-lg hover:bg-blue-500/10 text-muted hover:text-blue-500 transition-colors"
                            title="Mark as Sent"
                          >
                            <Send size={14} />
                          </button>
                        )}
                        {invoice.status === 'sent' && (
                          <button
                            onClick={() => updateStatus(invoice.id, 'paid')}
                            className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors"
                          >
                            Paid
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* PDF Preview Modal */}
      <Modal isOpen={showPreview} onClose={() => setShowPreview(false)} title="Invoice Preview" size="xl">
        <div className="h-[70vh]">
          {previewUrl && (
            <iframe src={previewUrl} className="w-full h-full rounded-lg border border-border" title="Invoice PDF Preview" />
          )}
        </div>
      </Modal>

      {/* Invoice Detail Modal */}
      <Modal isOpen={showDetailModal} onClose={() => setShowDetailModal(false)} title="Invoice Details" size="md">
        {selectedInvoice && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">{selectedInvoice.invoice_number}</h3>
              <StatusBadge status={selectedInvoice.status} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-surface-hover">
                <p className="text-xs text-muted mb-1">Customer</p>
                <p className="text-sm font-medium">{selectedInvoice.customer.name}</p>
              </div>
              <div className="p-3 rounded-xl bg-surface-hover">
                <p className="text-xs text-muted mb-1">Amount</p>
                <p className="text-lg font-bold text-primary">${selectedInvoice.total.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleDownloadPDF(selectedInvoice)}
                className="flex-1 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
              >
                <Download size={14} />
                Download PDF
              </button>
              <button
                onClick={() => { handlePreviewPDF(selectedInvoice); setShowDetailModal(false); }}
                className="flex-1 py-2 rounded-lg border border-border text-sm font-medium hover:bg-surface-hover transition-colors flex items-center justify-center gap-2"
              >
                <Eye size={14} />
                Preview
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
