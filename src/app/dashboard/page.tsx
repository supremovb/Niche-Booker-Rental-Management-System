'use client';

import { motion } from 'framer-motion';
import {
  DollarSign, Package, Users, FileText, TrendingUp, Calendar,
  ArrowUpRight, ArrowDownRight, Clock, AlertTriangle
} from 'lucide-react';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { demoStats, getDemoRentalsWithDetails, demoCustomers, demoItems } from '@/lib/demo-data';
import { format } from 'date-fns';
import Link from 'next/link';

export default function DashboardPage() {
  const rentals = getDemoRentalsWithDetails();
  const recentRentals = rentals.slice(0, 5);
  const topCustomers = [...demoCustomers].sort((a, b) => b.total_spent - a.total_spent).slice(0, 5);

  // Revenue chart data (fake sparkline)
  const revenueData = [30, 45, 35, 55, 40, 60, 50, 70, 55, 75, 65, 85];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold"
          >
            Dashboard
          </motion.h1>
          <p className="text-sm text-muted mt-1">Welcome back! Here&apos;s what&apos;s happening with your rentals.</p>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2"
        >
          <Link
            href="/dashboard/rentals"
            className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-surface-hover transition-colors"
          >
            View All Rentals
          </Link>
          <Link
            href="/dashboard/calendar"
            className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
          >
            Open Calendar
          </Link>
        </motion.div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={`$${demoStats.totalRevenue.toLocaleString()}`}
          change={demoStats.revenueGrowth}
          icon={DollarSign}
          color="emerald"
          delay={0}
        />
        <StatCard
          title="Active Rentals"
          value={demoStats.activeRentals}
          icon={FileText}
          color="indigo"
          delay={0.1}
        />
        <StatCard
          title="Total Items"
          value={demoStats.totalItems}
          icon={Package}
          color="amber"
          delay={0.2}
        />
        <StatCard
          title="Total Customers"
          value={demoStats.totalCustomers}
          change={demoStats.customerGrowth}
          icon={Users}
          color="cyan"
          delay={0.3}
        />
      </div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-card rounded-2xl border border-border p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold">Revenue Overview</h2>
              <p className="text-sm text-muted mt-0.5">Monthly revenue for the year</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1 text-emerald-500">
                <TrendingUp size={14} />
                +{demoStats.revenueGrowth}%
              </span>
            </div>
          </div>
          {/* Simple bar chart */}
          <div className="flex items-end gap-2 h-48">
            {revenueData.map((value, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${value}%` }}
                transition={{ delay: 0.4 + i * 0.05, duration: 0.5 }}
                className="flex-1 bg-gradient-to-t from-indigo-500 to-indigo-400 rounded-t-md relative group cursor-pointer hover:from-indigo-600 hover:to-indigo-500 transition-colors"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  ${(value * 50).toLocaleString()}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
              <div key={m} className="flex-1 text-center text-xs text-muted">{m}</div>
            ))}
          </div>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl border border-border p-6"
        >
          <h2 className="font-semibold mb-4">Rental Status</h2>
          <div className="space-y-4">
            {[
              { label: 'Active', count: demoStats.activeRentals, color: 'bg-blue-500', total: 10 },
              { label: 'Pending', count: demoStats.pendingRentals, color: 'bg-amber-500', total: 10 },
              { label: 'Completed', count: demoStats.completedRentals, color: 'bg-emerald-500', total: 10 },
              { label: 'Overdue', count: demoStats.overdueRentals, color: 'bg-rose-500', total: 10 },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span>{item.label}</span>
                  <span className="font-medium">{item.count}</span>
                </div>
                <div className="h-2 bg-surface-hover rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.count / item.total) * 100}%` }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className={`h-full ${item.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-amber-500 mb-2">
              <AlertTriangle size={14} />
              <span className="font-medium">{demoStats.overdueRentals} overdue rental</span>
            </div>
            <p className="text-xs text-muted">Requires immediate attention</p>
          </div>
        </motion.div>
      </div>

      {/* Recent rentals & top customers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent rentals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-2xl border border-border overflow-hidden"
        >
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold">Recent Rentals</h2>
            <Link href="/dashboard/rentals" className="text-sm text-primary hover:text-primary-dark transition-colors flex items-center gap-1">
              View all <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentRentals.map((rental, i) => (
              <motion.div
                key={rental.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                className="p-4 flex items-center gap-4 hover:bg-surface-hover transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Package size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{rental.item.name}</p>
                  <p className="text-xs text-muted">{rental.customer.name}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-medium">${rental.total_amount}</p>
                  <StatusBadge status={rental.status} size="sm" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Top customers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card rounded-2xl border border-border overflow-hidden"
        >
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold">Top Customers</h2>
            <Link href="/dashboard/customers" className="text-sm text-primary hover:text-primary-dark transition-colors flex items-center gap-1">
              View all <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {topCustomers.map((customer, i) => (
              <motion.div
                key={customer.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.05 }}
                className="p-4 flex items-center gap-4 hover:bg-surface-hover transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {customer.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{customer.name}</p>
                  <p className="text-xs text-muted">{customer.company || customer.email}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-medium">${customer.total_spent.toLocaleString()}</p>
                  <p className="text-xs text-muted">{customer.total_rentals} rentals</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
