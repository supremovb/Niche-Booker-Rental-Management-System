'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, Search, Mail, Phone, Building2, MapPin, DollarSign, FileText, Trash2, Edit, Eye } from 'lucide-react';
import Modal from '@/components/Modal';
import { demoCustomers } from '@/lib/demo-data';
import { Customer } from '@/lib/types';

export default function CustomersPage() {
  const [customers, setCustomers] = useState(demoCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [newCustomer, setNewCustomer] = useState({
    name: '', email: '', phone: '', address: '', company: '', notes: ''
  });

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (c.company?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleAdd = () => {
    const customer: Customer = {
      id: String(customers.length + 1),
      user_id: null,
      name: newCustomer.name,
      email: newCustomer.email,
      phone: newCustomer.phone || null,
      address: newCustomer.address || null,
      company: newCustomer.company || null,
      notes: newCustomer.notes || null,
      total_rentals: 0,
      total_spent: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setCustomers([customer, ...customers]);
    setShowAddModal(false);
    setNewCustomer({ name: '', email: '', phone: '', address: '', company: '', notes: '' });
  };

  const handleDelete = (id: string) => {
    setCustomers(customers.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold">
            Customers
          </motion.h1>
          <p className="text-sm text-muted mt-1">{customers.length} customers in your database</p>
        </div>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25 flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus size={16} />
          Add Customer
        </motion.button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search customers by name, email, or company..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-surface border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        />
      </div>

      {/* Customer cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredCustomers.map((customer, i) => (
            <motion.div
              key={customer.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ y: -4 }}
              className="bg-card rounded-2xl border border-border p-5 cursor-pointer group"
              onClick={() => { setSelectedCustomer(customer); setShowDetailModal(true); }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg shrink-0">
                    {customer.name[0]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{customer.name}</h3>
                    {customer.company && (
                      <p className="text-xs text-muted flex items-center gap-1">
                        <Building2 size={10} />
                        {customer.company}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(customer.id); }}
                  className="p-1.5 rounded-lg hover:bg-danger/10 text-muted hover:text-danger transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-muted">
                  <Mail size={12} />
                  {customer.email}
                </div>
                {customer.phone && (
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <Phone size={12} />
                    {customer.phone}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="flex items-center gap-1 text-xs">
                  <FileText size={12} className="text-muted" />
                  <span className="font-medium">{customer.total_rentals}</span>
                  <span className="text-muted">rentals</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <DollarSign size={12} className="text-emerald-500" />
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">${customer.total_spent.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add Customer Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Customer" size="md">
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Full Name *</label>
              <input
                type="text"
                value={newCustomer.name}
                onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                placeholder="John Doe"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Email *</label>
              <input
                type="email"
                value={newCustomer.email}
                onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                placeholder="john@example.com"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Phone</label>
              <input
                type="tel"
                value={newCustomer.phone}
                onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                placeholder="(555) 123-4567"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Company</label>
              <input
                type="text"
                value={newCustomer.company}
                onChange={(e) => setNewCustomer({ ...newCustomer, company: e.target.value })}
                placeholder="Company name"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Address</label>
            <input
              type="text"
              value={newCustomer.address}
              onChange={(e) => setNewCustomer({ ...newCustomer, address: e.target.value })}
              placeholder="123 Main St, City, State"
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Notes</label>
            <textarea
              value={newCustomer.notes}
              onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
              placeholder="Additional notes..."
              rows={2}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowAddModal(false)} className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-surface-hover transition-colors">
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={!newCustomer.name || !newCustomer.email}
              className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              Add Customer
            </button>
          </div>
        </div>
      </Modal>

      {/* Customer Detail Modal */}
      <Modal isOpen={showDetailModal} onClose={() => setShowDetailModal(false)} title="Customer Details" size="md">
        {selectedCustomer && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-2xl shrink-0">
                {selectedCustomer.name[0]}
              </div>
              <div>
                <h3 className="text-lg font-bold">{selectedCustomer.name}</h3>
                {selectedCustomer.company && (
                  <p className="text-sm text-muted">{selectedCustomer.company}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-surface-hover">
                <div className="flex items-center gap-2 text-xs text-muted mb-1">
                  <Mail size={12} />
                  Email
                </div>
                <p className="text-sm font-medium">{selectedCustomer.email}</p>
              </div>
              <div className="p-3 rounded-xl bg-surface-hover">
                <div className="flex items-center gap-2 text-xs text-muted mb-1">
                  <Phone size={12} />
                  Phone
                </div>
                <p className="text-sm font-medium">{selectedCustomer.phone || 'N/A'}</p>
              </div>
              <div className="p-3 rounded-xl bg-surface-hover">
                <div className="flex items-center gap-2 text-xs text-muted mb-1">
                  <MapPin size={12} />
                  Address
                </div>
                <p className="text-sm font-medium">{selectedCustomer.address || 'N/A'}</p>
              </div>
              <div className="p-3 rounded-xl bg-surface-hover">
                <div className="flex items-center gap-2 text-xs text-muted mb-1">
                  <FileText size={12} />
                  Total Rentals
                </div>
                <p className="text-sm font-medium">{selectedCustomer.total_rentals}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
              <p className="text-sm text-muted mb-1">Total Spent</p>
              <p className="text-2xl font-bold text-primary">${selectedCustomer.total_spent.toLocaleString()}</p>
            </div>

            {selectedCustomer.notes && (
              <div className="p-3 rounded-xl bg-surface-hover">
                <p className="text-xs text-muted mb-1">Notes</p>
                <p className="text-sm">{selectedCustomer.notes}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
