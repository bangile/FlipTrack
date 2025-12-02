import React from 'react';
import { CurrencyCode } from '../types';
import { CURRENCIES } from '../constants';

interface FinancialInputProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  currency: CurrencyCode;
  placeholder?: string;
  className?: string;
}

export const FinancialInput: React.FC<FinancialInputProps> = ({
  label,
  value,
  onChange,
  currency,
  placeholder = '0',
  className = '',
}) => {
  const symbol = CURRENCIES.find(c => c.code === currency)?.symbol;

  return (
    <div className={`flex flex-col ${className}`}>
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="text-slate-400 font-medium">{symbol}</span>
        </div>
        <input
          type="number"
          min="0"
          step="1"
          value={value === 0 ? '' : value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="block w-full pl-8 pr-3 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-900 font-medium text-lg placeholder-slate-300"
          placeholder={placeholder}
        />
      </div>
    </div>
  );
};
