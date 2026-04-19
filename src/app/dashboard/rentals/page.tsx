'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Plus, Search, Filter, Calendar, DollarSign, User, Package, Trash2 } from 'lucide-react';
import Modal from '@/components/Modal';
import StatusBadge from '@/components/StatusBadge';
import { getDemoRentalsWithDetails, demoItems, demoCustomers } from '@/lib/demo-data';
import { RentalWithDetails } from '@/lib/types';
import { format, parseISO, differenceInDays } from 'date-fns';

export default function RentalsPage() {
  const [rentals, setRentals] = useState(getDemoRentalsWithDetails());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedRental, setSelectedRental] = useState<RentalWithDetails | null>(null);
  const [newRental, setNewRental] = useState({
    customer_id: '', item_id: '', start_date: '', end_date: '', quantity: '1', notes: ''
  });

  const filteredRentals = rentals.filter(r => {
    const matchesSearch = r.item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: rentals.length,
    pending: rentals.filter(r => r.status === 'pending').length,
    active: rentals.filter(r => r.status === 'active').length,
    completed: rentals.filter(r => r.status === 'completed').length,
    overdue: rentals.filter(r => r.status === 'overdue').length,
  };

  const handleAddRental = () => {
    const item = demoItems.find(i => i.id === newRental.item_id);
    const customer = demoCustomers.find(c => c.id === newRental.customer_id);
    if (!item || !customer || !newRental.start_date || !newRental.end_date) return;

    const days = differenceInDays(parseISO(newRental.end_date), parseISO(newRental.start_date)) + 1;
    const qty = parseInt(newRental.quantity) || 1;
    const total = days * item.daily_rate * qty;

    const rental: RentalWithDetails = {
      id: String(rentals.length + 1),
      customer_id: customer.id,
      item_id: item.id,
      start_date: newRental.start_date,
      end_date: newRental.end_date,
      quantity: qty,
      daily_rate: item.daily_rate,
      total_amount: total,
      status: 'pending',
      notes: newRental.notes || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      customer,
      item,
    };

    setRentals([rental, ...rentals]);
    setShowAddModal(false);
    setNewRental({ customer_id: '', item_id: '', start_date: '', end_date: '', quantity: '1', notes: '' });
  };

  const updateStatus = (id: string, status: RentalWithDetails['status']) => {
    setRentals(rentals.map(r => r.id === id ? { ...r, status } : r));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold">
            Rentals
          </motion.h1>
          <p className="text-sm text-muted mt-1">Manage all your rental bookings</p>
        </div>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25 flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus size={16} />
          New Rental
        </motion.button>
      </div>

      {/* Status tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(['all', 'pending', 'active', 'completed', 'overdue'] as const).map(status => (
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
          placeholder="Search by item or customer name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-surface border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        />
      </div>

      {/* Rentals table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-surface-hover/50">
                <th className="text-left text-xs font-medium text-muted px-4 py-3">Rental</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3 hidden md:table-cell">Customer</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3 hidden sm:table-cell">Period</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">Amount</th>
                <th className="text-left text-xs font-medium text-muted px-4 py-3">Status</th>
                <th className="text-right text-xs font-medium text-muted px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredRentals.map((rental, i) => (
                  <motion.tr
                    key={rental.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className="border-b border-border hover:bg-surface-hover/50 transition-colors cursor-pointer"
                    onClick={() => { setSelectedRental(rental); setShowDetailModal(true); }}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <Package size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{rental.item.name}</p>
                          <p className="text-xs text-muted">Qty: {rental.quantity}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <p className="text-sm">{rental.customer.name}</p>
                      <p className="text-xs text-muted">{rental.customer.company || rental.customer.email}</p>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <p className="text-sm">{format(parseISO(rental.start_date), 'MMM dd')} - {format(parseISO(rental.end_date), 'MMM dd')}</p>
                      <p className="text-xs text-muted">
                        {differenceInDays(parseISO(rental.end_date), parseISO(rental.start_date)) + 1} days
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium">${rental.total_amount.toLocaleString()}</p>
                      <p className="text-xs text-muted">${rental.daily_rate}/day</p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={rental.status} size="sm" />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1" onClick={e => e.stopPropagation()}>
                        {rental.status === 'pending' && (
                          <button
                            onClick={() => updateStatus(rental.id, 'active')}
                            className="px-2 py-1 rounded text-xs font-medium bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 transition-colors"
                          >
                            Activate
                          </button>
                        )}
                        {rental.status === 'active' && (
                          <button
                            onClick={() => updateStatus(rental.id, 'completed')}
                            className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors"
                          >
                            Complete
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

      {/* New Rental Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Create New Rental" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Customer *</label>
              <select
                value={newRental.customer_id}
                onChange={(e) => setNewRental({ ...newRental, customer_id: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Select customer</option>
                {demoCustomers.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Item *</label>
              <select
                value={newRental.item_id}
                onChange={(e) => setNewRental({ ...newRental, item_id: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Select item</option>
                {demoItems.filter(i => i.status === 'available').map(i => (
                  <option key={i.id} value={i.id}>{i.name} (${i.daily_rate}/day)</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Start Date *</label>
              <input
                type="date"
                value={newRental.start_date}
                onChange={(e) => setNewRental({ ...newRental, start_date: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">End Date *</label>
              <input
                type="date"
                value={newRental.end_date}
                onChange={(e) => setNewRental({ ...newRental, end_date: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Quantity</label>
              <input
                type="number"
                value={newRental.quantity}
                onChange={(e) => setNewRental({ ...newRental, quantity: e.target.value })}
                min="1"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Auto-calculated total */}
          {newRental.item_id && newRental.start_date && newRental.end_date && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-4 rounded-xl bg-primary/5 border border-primary/20"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Estimated Total</span>
                <span className="text-lg font-bold text-primary">
                  ${(() => {
                    const item = demoItems.find(i => i.id === newRental.item_id);
                    const days = differenceInDays(parseISO(newRental.end_date), parseISO(newRental.start_date)) + 1;
                    const qty = parseInt(newRental.quantity) || 1;
                    return ((item?.daily_rate || 0) * Math.max(days, 0) * qty).toLocaleString();
                  })()}
                </span>
              </div>
            </motion.div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1.5">Notes</label>
            <textarea
              value={newRental.notes}
              onChange={(e) => setNewRental({ ...newRental, notes: e.target.value })}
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
              onClick={handleAddRental}
              disabled={!newRental.customer_id || !newRental.item_id || !newRental.start_date || !newRental.end_date}
              className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              Create Rental
            </button>
          </div>
        </div>
      </Modal>

      {/* Rental Detail Modal */}
      <Modal isOpen={showDetailModal} onClose={() => setShowDetailModal(false)} title="Rental Details" size="md">
        {selectedRental && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Package size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">{selectedRental.item.name}</h3>
                  <p className="text-sm text-muted">Qty: {selectedRental.quantity}</p>
                </div>
              </div>
              <StatusBadge status={selectedRental.status} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-surface-hover">
                <div className="flex items-center gap-2 text-xs text-muted mb-1">
                  <User size={12} />
                  Customer
                </div>
                <p className="text-sm font-medium">{selectedRental.customer.name}</p>
                <p className="text-xs text-muted">{selectedRental.customer.email}</p>
              </div>
              <div className="p-3 rounded-xl bg-surface-hover">
                <div className="flex items-center gap-2 text-xs text-muted mb-1">
                  <DollarSign size={12} />
                  Total
                </div>
                <p className="text-lg font-bold text-primary">${selectedRental.total_amount.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-xl bg-surface-hover">
                <div className="flex items-center gap-2 text-xs text-muted mb-1">
                  <Calendar size={12} />
                  Start Date
                </div>
                <p className="text-sm font-medium">{format(parseISO(selectedRental.start_date), 'MMM dd, yyyy')}</p>
              </div>
              <div className="p-3 rounded-xl bg-surface-hover">
                <div className="flex items-center gap-2 text-xs text-muted mb-1">
                  <Calendar size={12} />
                  End Date
                </div>
                <p className="text-sm font-medium">{format(parseISO(selectedRental.end_date), 'MMM dd, yyyy')}</p>
              </div>
            </div>

            {selectedRental.notes && (
              <div className="p-3 rounded-xl bg-surface-hover">
                <p className="text-xs text-muted mb-1">Notes</p>
                <p className="text-sm">{selectedRental.notes}</p>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              {selectedRental.status === 'pending' && (
                <button
                  onClick={() => { updateStatus(selectedRental.id, 'active'); setShowDetailModal(false); }}
                  className="flex-1 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors"
                >
                  Mark as Active
                </button>
              )}
              {selectedRental.status === 'active' && (
                <button
                  onClick={() => { updateStatus(selectedRental.id, 'completed'); setShowDetailModal(false); }}
                  className="flex-1 py-2 rounded-lg bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors"
                >
                  Mark as Completed
                </button>
              )}
              {(selectedRental.status === 'pending' || selectedRental.status === 'active') && (
                <button
                  onClick={() => { updateStatus(selectedRental.id, 'cancelled'); setShowDetailModal(false); }}
                  className="py-2 px-4 rounded-lg border border-danger text-danger text-sm font-medium hover:bg-danger/10 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
