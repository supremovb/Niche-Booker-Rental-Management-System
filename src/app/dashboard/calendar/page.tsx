'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Package } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isWithinInterval, parseISO } from 'date-fns';
import StatusBadge from '@/components/StatusBadge';
import Modal from '@/components/Modal';
import { demoItems, demoRentals, demoCustomers, demoCategories } from '@/lib/demo-data';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showDayModal, setShowDayModal] = useState(false);
  const [selectedItemFilter, setSelectedItemFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'month' | 'list'>('month');

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Pad start of month
  const startPadding = monthStart.getDay();
  const paddedDays: (Date | null)[] = [...Array.from({ length: startPadding }, () => null), ...daysInMonth];

  const getRentalsForDay = (day: Date) => {
    return demoRentals.filter(rental => {
      const start = parseISO(rental.start_date);
      const end = parseISO(rental.end_date);
      const inRange = isWithinInterval(day, { start, end }) || isSameDay(day, start) || isSameDay(day, end);
      const matchesItem = selectedItemFilter === 'all' || rental.item_id === selectedItemFilter;
      return inRange && matchesItem && rental.status !== 'cancelled';
    });
  };

  const getDayStatus = (day: Date) => {
    const rentals = getRentalsForDay(day);
    if (rentals.length === 0) return 'available';
    const activeOrPending = rentals.filter(r => r.status === 'active' || r.status === 'pending');
    if (activeOrPending.length >= 3) return 'busy';
    if (activeOrPending.length > 0) return 'partial';
    return 'available';
  };

  const dayStatusColors = {
    available: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/40',
    partial: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/40',
    busy: 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/40',
  };

  const selectedDayRentals = selectedDate ? getRentalsForDay(selectedDate) : [];

  // List view: upcoming rentals sorted by start date
  const upcomingRentals = useMemo(() => {
    return [...demoRentals]
      .filter(r => r.status !== 'cancelled' && (selectedItemFilter === 'all' || r.item_id === selectedItemFilter))
      .sort((a, b) => a.start_date.localeCompare(b.start_date));
  }, [selectedItemFilter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold">
            Availability Calendar
          </motion.h1>
          <p className="text-sm text-muted mt-1">Visual overview of item availability</p>
        </div>
        <div className="flex gap-2">
          <div className="flex rounded-lg border border-border overflow-hidden">
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1.5 text-sm ${viewMode === 'month' ? 'bg-primary text-white' : 'bg-surface hover:bg-surface-hover'} transition-colors`}
            >
              Month
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-sm ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-surface hover:bg-surface-hover'} transition-colors`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <select
          value={selectedItemFilter}
          onChange={(e) => setSelectedItemFilter(e.target.value)}
          className="px-3 py-2 rounded-lg bg-surface border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          <option value="all">All Items</option>
          {demoItems.map(item => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-emerald-400" />
            <span className="text-muted">Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-amber-400" />
            <span className="text-muted">Partial</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-rose-400" />
            <span className="text-muted">Busy</span>
          </div>
        </div>
      </div>

      {viewMode === 'month' ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl border border-border overflow-hidden"
        >
          {/* Month navigation */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <button
              onClick={() => setCurrentDate(subMonths(currentDate, 1))}
              className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <h2 className="text-lg font-semibold">{format(currentDate, 'MMMM yyyy')}</h2>
            <button
              onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 border-b border-border">
            {WEEKDAYS.map(day => (
              <div key={day} className="px-2 py-2 text-center text-xs font-medium text-muted">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7">
            {paddedDays.map((day, i) => {
              if (!day) {
                return <div key={`empty-${i}`} className="min-h-[80px] sm:min-h-[100px] border-b border-r border-border bg-surface-hover/30" />;
              }

              const status = getDayStatus(day);
              const rentals = getRentalsForDay(day);
              const isToday = isSameDay(day, new Date());

              return (
                <motion.div
                  key={day.toISOString()}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { setSelectedDate(day); setShowDayModal(true); }}
                  className={`min-h-[80px] sm:min-h-[100px] border-b border-r border-border p-1.5 sm:p-2 cursor-pointer transition-colors ${dayStatusColors[status]} ${isToday ? 'ring-2 ring-primary ring-inset' : ''}`}
                >
                  <div className={`text-sm font-medium mb-1 ${isToday ? 'text-primary font-bold' : ''}`}>
                    {format(day, 'd')}
                  </div>
                  <div className="space-y-0.5 hidden sm:block">
                    {rentals.slice(0, 2).map(rental => {
                      const item = demoItems.find(i => i.id === rental.item_id);
                      return (
                        <div
                          key={rental.id}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary truncate"
                        >
                          {item?.name}
                        </div>
                      );
                    })}
                    {rentals.length > 2 && (
                      <div className="text-[10px] text-muted">+{rentals.length - 2} more</div>
                    )}
                  </div>
                  {/* Mobile: show dots */}
                  <div className="flex gap-0.5 sm:hidden">
                    {rentals.slice(0, 3).map((_, j) => (
                      <div key={j} className="w-1.5 h-1.5 rounded-full bg-primary" />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      ) : (
        /* List view */
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="divide-y divide-border">
            {upcomingRentals.map((rental, i) => {
              const item = demoItems.find(it => it.id === rental.item_id);
              const customer = demoCustomers.find(c => c.id === rental.customer_id);
              return (
                <motion.div
                  key={rental.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="p-4 flex flex-col sm:flex-row sm:items-center gap-3 hover:bg-surface-hover/50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Package size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{item?.name}</p>
                      <p className="text-xs text-muted">{customer?.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="text-muted">
                      {format(parseISO(rental.start_date), 'MMM dd')} → {format(parseISO(rental.end_date), 'MMM dd')}
                    </div>
                    <div className="font-medium">${rental.total_amount}</div>
                    <StatusBadge status={rental.status} size="sm" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Day Detail Modal */}
      <Modal
        isOpen={showDayModal}
        onClose={() => setShowDayModal(false)}
        title={selectedDate ? format(selectedDate, 'EEEE, MMMM d, yyyy') : ''}
        size="md"
      >
        {selectedDate && (
          <div className="space-y-3">
            {selectedDayRentals.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mx-auto mb-3">
                  <Package size={24} />
                </div>
                <p className="text-sm font-medium">All items available</p>
                <p className="text-xs text-muted mt-1">No rentals scheduled for this day</p>
              </div>
            ) : (
              selectedDayRentals.map(rental => {
                const item = demoItems.find(i => i.id === rental.item_id);
                const customer = demoCustomers.find(c => c.id === rental.customer_id);
                return (
                  <motion.div
                    key={rental.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl border border-border hover:bg-surface-hover transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm font-semibold">{item?.name}</p>
                        <p className="text-xs text-muted">{customer?.name}</p>
                      </div>
                      <StatusBadge status={rental.status} size="sm" />
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted">
                      <span>Qty: {rental.quantity}</span>
                      <span>{format(parseISO(rental.start_date), 'MMM dd')} - {format(parseISO(rental.end_date), 'MMM dd')}</span>
                      <span className="font-medium text-foreground">${rental.total_amount}</span>
                    </div>
                    {rental.notes && (
                      <p className="text-xs text-muted mt-2 italic">{rental.notes}</p>
                    )}
                  </motion.div>
                );
              })
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
