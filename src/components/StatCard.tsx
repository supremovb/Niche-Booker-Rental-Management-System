'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  color: string;
  delay?: number;
}

export default function StatCard({ title, value, change, icon: Icon, color, delay = 0 }: StatCardProps) {
  const colorMap: Record<string, string> = {
    indigo: 'from-indigo-500 to-indigo-600',
    amber: 'from-amber-500 to-amber-600',
    cyan: 'from-cyan-500 to-cyan-600',
    emerald: 'from-emerald-500 to-emerald-600',
    rose: 'from-rose-500 to-rose-600',
    violet: 'from-violet-500 to-violet-600',
  };

  const bgColorMap: Record<string, string> = {
    indigo: 'bg-indigo-500/10',
    amber: 'bg-amber-500/10',
    cyan: 'bg-cyan-500/10',
    emerald: 'bg-emerald-500/10',
    rose: 'bg-rose-500/10',
    violet: 'bg-violet-500/10',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}
      className="bg-card rounded-2xl border border-border p-5 relative overflow-hidden group cursor-pointer"
    >
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-sm text-muted font-medium">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {change !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${change >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              <span>{change >= 0 ? '↑' : '↓'}</span>
              <span>{Math.abs(change)}%</span>
              <span className="text-muted text-xs">vs last month</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl ${bgColorMap[color] || 'bg-indigo-500/10'}`}>
          <Icon size={22} className={`text-${color}-500`} style={{ color: `var(--color-${color === 'indigo' ? 'primary' : color})` }} />
        </div>
      </div>

      {/* Decorative gradient */}
      <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-gradient-to-br ${colorMap[color] || 'from-indigo-500 to-indigo-600'} opacity-[0.07] group-hover:opacity-[0.12] transition-opacity`} />
    </motion.div>
  );
}
