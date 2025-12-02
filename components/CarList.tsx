import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Car, CarStatus, CurrencyCode } from '../types';
import { STATUS_COLORS, calculateCarFinancials, formatCurrency } from '../constants';
import { ChevronRight, DollarSign, Wrench } from 'lucide-react';

interface CarListProps {
  cars: Car[];
  currency: CurrencyCode;
}

export const CarList: React.FC<CarListProps> = ({ cars, currency }) => {
  const [view, setView] = useState<'active' | 'history'>('active');

  const filteredCars = cars.filter(car => 
    view === 'active' 
      ? car.status !== CarStatus.SOLD 
      : car.status === CarStatus.SOLD
  );

  return (
    <div className="h-full flex flex-col">
      {/* Toggle */}
      <div className="flex bg-slate-200 p-1 rounded-lg mb-4">
        <button
          onClick={() => setView('active')}
          className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
            view === 'active' 
              ? 'bg-white text-slate-900 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Active Garage ({cars.filter(c => c.status !== CarStatus.SOLD).length})
        </button>
        <button
          onClick={() => setView('history')}
          className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
            view === 'history' 
              ? 'bg-white text-slate-900 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Flip History ({cars.filter(c => c.status === CarStatus.SOLD).length})
        </button>
      </div>

      {/* List */}
      <div className="flex-1 space-y-3 overflow-y-auto pb-4">
        {filteredCars.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400">
            <p>No cars in {view} view.</p>
            {view === 'active' && (
              <Link to="/add" className="mt-4 text-blue-600 font-semibold text-sm">Add your first car</Link>
            )}
          </div>
        ) : (
          filteredCars.map(car => {
            const financials = calculateCarFinancials(car);
            return (
              <Link 
                to={`/edit/${car.id}`} 
                key={car.id}
                className="block bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:border-blue-200 transition-colors"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">{car.year} {car.make} {car.model}</h3>
                    <div className="text-xs text-slate-400 font-mono mt-0.5">{car.vin || 'No VIN'}</div>
                  </div>
                  <span className={`px-2 py-1 rounded-md text-xs font-bold border ${STATUS_COLORS[car.status]}`}>
                    {car.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center text-slate-600">
                     <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-2 text-slate-500">
                       <DollarSign className="w-4 h-4" />
                     </div>
                     <div>
                       <div className="text-[10px] text-slate-400 uppercase font-bold">Invested</div>
                       <div className="font-semibold">{formatCurrency(financials.actualTotalCost, currency)}</div>
                     </div>
                  </div>
                  <div className="flex items-center text-slate-600">
                     <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-2 text-slate-500">
                       <Wrench className="w-4 h-4" />
                     </div>
                     <div>
                       <div className="text-[10px] text-slate-400 uppercase font-bold">Repairs</div>
                       <div className="font-semibold">{formatCurrency(financials.actualRepairs, currency)}</div>
                     </div>
                  </div>
                </div>

                {view === 'history' && (
                  <div className="mt-3 pt-3 border-t border-slate-50 flex justify-between items-center">
                    <span className="text-xs text-slate-500 font-medium uppercase">Profit</span>
                    <span className={`font-bold ${financials.realizedProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatCurrency(financials.realizedProfit, currency)} ({financials.roi.toFixed(0)}%)
                    </span>
                  </div>
                )}
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
};
