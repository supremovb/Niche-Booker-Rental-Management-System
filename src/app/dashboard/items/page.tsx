'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Plus, Search, Filter, Grid3X3, List, Edit, Trash2, Eye, MoreVertical, Tag, DollarSign } from 'lucide-react';
import Modal from '@/components/Modal';
import StatusBadge from '@/components/StatusBadge';
import { demoItems, demoCategories } from '@/lib/demo-data';
import { Item } from '@/lib/types';

export default function ItemsPage() {
  const [items, setItems] = useState(demoItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [editForm, setEditForm] = useState({ name: '', description: '', category_id: '', daily_rate: '', weekly_rate: '', quantity: '', status: 'available' as const });

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description?.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.category_id === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryName = (id: string | null) => demoCategories.find(c => c.id === id)?.name || 'Uncategorized';
  const getCategoryColor = (id: string | null) => demoCategories.find(c => c.id === id)?.color || '#6366f1';

  const handleAdd = () => {
    const newItem: Item = {
      id: String(items.length + 1),
      name: editForm.name,
      description: editForm.description || null,
      category_id: editForm.category_id || null,
      daily_rate: parseFloat(editForm.daily_rate) || 0,
      weekly_rate: editForm.weekly_rate ? parseFloat(editForm.weekly_rate) : null,
      quantity: parseInt(editForm.quantity) || 1,
      image_url: null,
      status: editForm.status,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setItems([...items, newItem]);
    setShowAddModal(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const resetForm = () => {
    setEditForm({ name: '', description: '', category_id: '', daily_rate: '', weekly_rate: '', quantity: '', status: 'available' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold">
            Items
          </motion.h1>
          <p className="text-sm text-muted mt-1">{items.length} items in your inventory</p>
        </div>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => { resetForm(); setShowAddModal(true); }}
          className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25 flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus size={16} />
          Add Item
        </motion.button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-surface border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 rounded-lg bg-surface border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          <option value="all">All Categories</option>
          {demoCategories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
        <div className="flex rounded-lg border border-border overflow-hidden">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-surface hover:bg-surface-hover'} transition-colors`}
          >
            <Grid3X3 size={16} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-2 ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-surface hover:bg-surface-hover'} transition-colors`}
          >
            <List size={16} />
          </button>
        </div>
      </div>

      {/* Items grid/list */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ y: -4 }}
                className="bg-card rounded-2xl border border-border overflow-hidden group cursor-pointer"
                onClick={() => { setSelectedItem(item); setShowDetailModal(true); }}
              >
                {/* Image placeholder */}
                <div className="h-40 bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center relative">
                  <Package size={40} className="text-muted/30" />
                  <div className="absolute top-3 right-3">
                    <StatusBadge status={item.status} size="sm" />
                  </div>
                  <div
                    className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-xs font-medium text-white"
                    style={{ backgroundColor: getCategoryColor(item.category_id) }}
                  >
                    {getCategoryName(item.category_id)}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-1 truncate">{item.name}</h3>
                  <p className="text-xs text-muted mb-3 line-clamp-2">{item.description || 'No description'}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-primary">${item.daily_rate}</span>
                      <span className="text-xs text-muted">/day</span>
                    </div>
                    <div className="text-xs text-muted">
                      Qty: {item.quantity}
                    </div>
                  </div>
                </div>
                <div className="px-4 pb-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedItem(item); setShowDetailModal(true); }}
                    className="flex-1 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
                  >
                    View
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                    className="py-1.5 px-3 rounded-lg bg-danger/10 text-danger text-xs font-medium hover:bg-danger/20 transition-colors"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-surface-hover/50">
                  <th className="text-left text-xs font-medium text-muted px-4 py-3">Item</th>
                  <th className="text-left text-xs font-medium text-muted px-4 py-3 hidden sm:table-cell">Category</th>
                  <th className="text-left text-xs font-medium text-muted px-4 py-3">Rate</th>
                  <th className="text-left text-xs font-medium text-muted px-4 py-3 hidden md:table-cell">Quantity</th>
                  <th className="text-left text-xs font-medium text-muted px-4 py-3">Status</th>
                  <th className="text-right text-xs font-medium text-muted px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredItems.map((item, i) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: i * 0.02 }}
                      className="border-b border-border hover:bg-surface-hover/50 transition-colors cursor-pointer"
                      onClick={() => { setSelectedItem(item); setShowDetailModal(true); }}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                            <Package size={18} />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{item.name}</p>
                            <p className="text-xs text-muted truncate max-w-[200px]">{item.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span
                          className="px-2 py-0.5 rounded-full text-xs font-medium text-white"
                          style={{ backgroundColor: getCategoryColor(item.category_id) }}
                        >
                          {getCategoryName(item.category_id)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm font-medium">${item.daily_rate}/day</span>
                        {item.weekly_rate && (
                          <span className="text-xs text-muted block">${item.weekly_rate}/week</span>
                        )}
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span className="text-sm">{item.quantity}</span>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={item.status} size="sm" />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                          className="p-1.5 rounded-lg hover:bg-danger/10 text-muted hover:text-danger transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Item Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Item" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Item Name *</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                placeholder="e.g., Party Tent 20x40"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Category</label>
              <select
                value={editForm.category_id}
                onChange={(e) => setEditForm({ ...editForm, category_id: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Select category</option>
                {demoCategories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Description</label>
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              placeholder="Brief description of the item..."
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Daily Rate ($) *</label>
              <input
                type="number"
                value={editForm.daily_rate}
                onChange={(e) => setEditForm({ ...editForm, daily_rate: e.target.value })}
                placeholder="0.00"
                min="0"
                step="0.01"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Weekly Rate ($)</label>
              <input
                type="number"
                value={editForm.weekly_rate}
                onChange={(e) => setEditForm({ ...editForm, weekly_rate: e.target.value })}
                placeholder="0.00"
                min="0"
                step="0.01"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Quantity</label>
              <input
                type="number"
                value={editForm.quantity}
                onChange={(e) => setEditForm({ ...editForm, quantity: e.target.value })}
                placeholder="1"
                min="1"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowAddModal(false)} className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-surface-hover transition-colors">
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={!editForm.name || !editForm.daily_rate}
              className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              Add Item
            </button>
          </div>
        </div>
      </Modal>

      {/* Item Detail Modal */}
      <Modal isOpen={showDetailModal} onClose={() => setShowDetailModal(false)} title="Item Details" size="md">
        {selectedItem && (
          <div className="space-y-4">
            <div className="h-48 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl flex items-center justify-center">
              <Package size={60} className="text-muted/30" />
            </div>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold">{selectedItem.name}</h3>
                <p className="text-sm text-muted mt-1">{selectedItem.description || 'No description'}</p>
              </div>
              <StatusBadge status={selectedItem.status} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-hover rounded-xl p-4">
                <p className="text-xs text-muted mb-1">Daily Rate</p>
                <p className="text-xl font-bold text-primary">${selectedItem.daily_rate}</p>
              </div>
              <div className="bg-surface-hover rounded-xl p-4">
                <p className="text-xs text-muted mb-1">Weekly Rate</p>
                <p className="text-xl font-bold">${selectedItem.weekly_rate || 'N/A'}</p>
              </div>
              <div className="bg-surface-hover rounded-xl p-4">
                <p className="text-xs text-muted mb-1">Quantity</p>
                <p className="text-xl font-bold">{selectedItem.quantity}</p>
              </div>
              <div className="bg-surface-hover rounded-xl p-4">
                <p className="text-xs text-muted mb-1">Category</p>
                <p className="text-sm font-medium">{getCategoryName(selectedItem.category_id)}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
