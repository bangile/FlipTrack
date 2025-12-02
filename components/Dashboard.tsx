import React, { useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend 
} from 'recharts';
import { TrendingUp, Wallet, Car as CarIcon, DollarSign } from 'lucide-react';
import { Car, CurrencyCode } from '../types';
import { calculateCarFinancials, formatCurrency } from '../constants';

interface DashboardProps {
  cars: Car[];
  stats: any;
  currency: CurrencyCode;
}

export const Dashboard: React.FC<DashboardProps> = ({ cars, stats, currency }) => {
  
  // Prepare chart data: Active cars predicted vs actual
  const chartData = useMemo(() => {
    return cars
      .filter(c => c.status !== 'Sold')
      .map(car => {
        const fins = calculateCarFinancials(car);
        return {
          name: `${car.year} ${car.model}`,
          Predicted: fins.projectedTotalCost,
          Actual: fins.actualTotalCost,
        };
      });
  }, [cars]);

  const StatCard = ({ title, value, icon: Icon, colorClass }: any) => (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex items-start justify-between">
      <div>
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800 mt-1">{value}</h3>
      </div>
      <div className={`p-2 rounded-lg ${colorClass}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <StatCard 
          title="Net Profit (YTD)" 
          value={formatCurrency(stats.netProfitYTD, currency)} 
          icon={TrendingUp}
          colorClass="bg-emerald-500"
        />
        <StatCard 
          title="Active Flips" 
          value={stats.activeFlipsCount} 
          icon={CarIcon}
          colorClass="bg-blue-500"
        />
        <StatCard 
          title="Inventory Value" 
          value={formatCurrency(stats.totalInventoryValue, currency)} 
          icon={Wallet}
          colorClass="bg-indigo-500"
        />
        <StatCard 
          title="Avg. ROI" 
          value={`${stats.averageRoi.toFixed(1)}%`} 
          icon={DollarSign}
          colorClass="bg-amber-500"
        />
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Budget Tracker (Active)</h3>
        {chartData.length > 0 ? (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
                <Bar dataKey="Predicted" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="Actual" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-32 flex items-center justify-center text-slate-400 text-sm">
            No active cars to display.
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-5 text-white shadow-lg">
          <h3 className="font-bold text-lg mb-1">Quick Tips</h3>
          <p className="text-slate-300 text-sm opacity-90">
            Remember to log every receipt immediately. Small parts add up and eat into your margins!
          </p>
        </div>
      </div>
    </div>
  );
};
