import React, { type ComponentType, type SVGProps } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown } from 'lucide-react';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

export interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: IconType;
  color?: string;
}

export default function StatCard({
  label,
  value,
  change,
  changeLabel,
  icon: Icon,
  color = '#E11D48',
}: StatCardProps) {
  const isPositive = (change ?? 0) >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-[#111] border border-[#1e1e1e] rounded-xl p-5 hover:border-[#2b2b2b] transition-colors"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-[13px] text-[#888] font-medium">{label}</span>
        {Icon && (
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}15` }}>
            <Icon className="w-4 h-4" style={{ color }} />
          </div>
        )}
      </div>
      <div className="text-2xl font-semibold text-white tracking-tight">{value}</div>
      {change !== undefined && (
        <div className="flex items-center gap-1.5 mt-2">
          <span className={`flex items-center gap-0.5 text-xs font-medium ${isPositive ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {isPositive ? '+' : ''}{change}%
          </span>
          {changeLabel && <span className="text-[11px] text-[#666]">{changeLabel}</span>}
        </div>
      )}
    </motion.div>
  );
}