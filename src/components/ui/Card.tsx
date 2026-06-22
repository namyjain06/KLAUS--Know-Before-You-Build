import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  badge?: {
    text: string;
    variant: 'blue' | 'yellow' | 'green' | 'red' | 'gray';
  };
  actions?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  collapsible = false,
  defaultExpanded = true,
  badge,
  actions
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const badgeColorMap = {
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    yellow: 'bg-amber-50 text-amber-800 border-amber-200',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    red: 'bg-rose-50 text-rose-700 border-rose-200',
    gray: 'bg-slate-50 text-slate-700 border-slate-200'
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden transition-all duration-200 hover:shadow-sm">
      {/* Header */}
      <div 
        className={`px-5 py-4 flex items-center justify-between select-none ${
          collapsible ? 'cursor-pointer hover:bg-slate-50' : ''
        }`}
        onClick={() => collapsible && setExpanded(!expanded)}
      >
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold text-slate-900 tracking-tight text-[15px]">{title}</h3>
            {badge && (
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${badgeColorMap[badge.variant]}`}>
                {badge.text}
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
        
        <div className="flex items-center gap-3" onClick={(e) => actions && e.stopPropagation()}>
          {actions}
          {collapsible && (
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {expanded && (
        <div className="px-5 pb-5 border-t border-slate-100 pt-4 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );
};
