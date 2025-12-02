import React from 'react';
import { CurrencyCode } from '../types';
import { CURRENCIES } from '../constants';

interface SettingsProps {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
}

export const Settings: React.FC<SettingsProps> = ({ currency, setCurrency }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-slate-800">Global Settings</h2>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
        <label className="block text-sm font-semibold text-slate-700 mb-3">
          Currency Preference
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CURRENCIES.map((c) => (
            <button
              key={c.code}
              onClick={() => setCurrency(c.code)}
              className={`flex items-center justify-between p-3 rounded-lg border text-sm font-medium transition-all ${
                currency === c.code
                  ? 'bg-blue-50 border-blue-500 text-blue-700 ring-1 ring-blue-500'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{c.code}</span>
              <span className="text-slate-400 font-bold">{c.symbol}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-400">
          This will update the currency symbol across the entire application. It does not perform currency conversion.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
        <h3 className="text-sm font-semibold text-slate-700 mb-2">About FlipTrack Pro</h3>
        <p className="text-sm text-slate-500">
          Version 1.0.0
        </p>
        <p className="text-xs text-slate-400 mt-2">
          Designed for mobile use at auctions and garages.
        </p>
      </div>
    </div>
  );
};
