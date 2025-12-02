import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Car, CarStatus, CurrencyCode, ExpenseItem, ExpenseCategory } from '../types';
import { CURRENCIES, STATUS_COLORS, calculateCarFinancials, formatCurrency } from '../constants';
import { saveCar, getCars, deleteCar } from '../services/storage';
import { FinancialInput } from './FinancialInput';
import { Trash2, Plus, ArrowLeft, Save, AlertTriangle } from 'lucide-react';

interface CarFormProps {
  currency: CurrencyCode;
}

export const CarForm: React.FC<CarFormProps> = ({ currency }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const emptyCar: Car = {
    id: crypto.randomUUID(),
    make: '',
    model: '',
    year: new Date().getFullYear(),
    status: CarStatus.ACQUIRED,
    purchasePrice: 0,
    purchaseFees: 0,
    towingCost: 0,
    expenses: [],
    dateAcquired: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const [car, setCar] = useState<Car>(emptyCar);
  const [activeTab, setActiveTab] = useState<'info' | 'purchase' | 'repairs' | 'sale'>('info');

  useEffect(() => {
    if (isEdit && id) {
      const existing = getCars().find(c => c.id === id);
      if (existing) setCar(existing);
    }
  }, [id, isEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveCar(car);
    navigate('/inventory');
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this car? This cannot be undone.')) {
      if (car.id) deleteCar(car.id);
      navigate('/inventory');
    }
  };

  const addExpense = () => {
    const newExpense: ExpenseItem = {
      id: crypto.randomUUID(),
      description: '',
      category: 'Parts',
      estimatedCost: 0,
      actualCost: 0
    };
    setCar({ ...car, expenses: [...car.expenses, newExpense] });
  };

  const updateExpense = (index: number, field: keyof ExpenseItem, value: any) => {
    const newExpenses = [...car.expenses];
    newExpenses[index] = { ...newExpenses[index], [field]: value };
    setCar({ ...car, expenses: newExpenses });
  };

  const removeExpense = (index: number) => {
    const newExpenses = [...car.expenses];
    newExpenses.splice(index, 1);
    setCar({ ...car, expenses: newExpenses });
  };

  // Calculations for live feedback
  const financials = calculateCarFinancials(car);

  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button
      type="button"
      onClick={() => setActiveTab(id)}
      className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wide border-b-2 transition-colors ${
        activeTab === id 
        ? 'border-blue-600 text-blue-600' 
        : 'border-transparent text-slate-400 hover:text-slate-600'
      }`}
    >
      {label}
    </button>
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full min-h-[80vh]">
      <div className="flex items-center justify-between mb-6">
        <button type="button" onClick={() => navigate(-1)} className="text-slate-500 p-2 -ml-2">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-bold text-slate-800">{isEdit ? 'Edit Vehicle' : 'New Acquisition'}</h2>
        {isEdit ? (
           <button type="button" onClick={handleDelete} className="text-red-500 p-2">
             <Trash2 className="w-5 h-5" />
           </button>
        ) : <div className="w-9" />}
      </div>

      {/* Financial Summary Banner */}
      <div className="bg-slate-900 text-white rounded-xl p-4 mb-6 shadow-lg">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-slate-400 text-xs uppercase mb-1">Projected Profit</div>
            <div className="text-xl font-bold text-green-400">
              {formatCurrency(financials.projectedProfit, currency)}
            </div>
          </div>
          <div>
            <div className="text-slate-400 text-xs uppercase mb-1">Total Invested</div>
            <div className="text-xl font-bold">
              {formatCurrency(financials.actualTotalCost, currency)}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex mb-6 border-b border-slate-200">
        <TabButton id="info" label="Info" />
        <TabButton id="purchase" label="Buy" />
        <TabButton id="repairs" label="Fix" />
        <TabButton id="sale" label="Sell" />
      </div>

      <div className="flex-1 space-y-6">
        {activeTab === 'info' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Year</label>
                <input
                  type="number"
                  className="w-full p-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={car.year}
                  onChange={e => setCar({ ...car, year: parseInt(e.target.value) })}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Make</label>
                <input
                  type="text"
                  className="w-full p-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={car.make}
                  onChange={e => setCar({ ...car, make: e.target.value })}
                  placeholder="e.g. Honda"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Model</label>
              <input
                type="text"
                className="w-full p-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={car.model}
                onChange={e => setCar({ ...car, model: e.target.value })}
                placeholder="e.g. Civic LX"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">VIN (Optional)</label>
              <input
                type="text"
                className="w-full p-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm"
                value={car.vin || ''}
                onChange={e => setCar({ ...car, vin: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Status</label>
              <select
                className="w-full p-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={car.status}
                onChange={e => setCar({ ...car, status: e.target.value as CarStatus })}
              >
                {Object.values(CarStatus).map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {activeTab === 'purchase' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <FinancialInput 
              label="Auction Price" 
              value={car.purchasePrice} 
              onChange={v => setCar({...car, purchasePrice: v})}
              currency={currency}
            />
            <FinancialInput 
              label="Auction Fees" 
              value={car.purchaseFees} 
              onChange={v => setCar({...car, purchaseFees: v})}
              currency={currency}
            />
            <FinancialInput 
              label="Towing / Transport" 
              value={car.towingCost} 
              onChange={v => setCar({...car, towingCost: v})}
              currency={currency}
            />
            <div className="pt-4 border-t border-slate-200">
              <div className="flex justify-between items-center text-sm font-bold text-slate-700">
                <span>Total Acquisition Cost</span>
                <span>{formatCurrency(financials.totalPurchase, currency)}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'repairs' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
             <div className="flex justify-between items-center mb-2">
               <h3 className="text-sm font-bold text-slate-700">Repair Expenses</h3>
               <button type="button" onClick={addExpense} className="text-blue-600 text-sm font-semibold flex items-center">
                 <Plus className="w-4 h-4 mr-1" /> Add Item
               </button>
             </div>
             
             {car.expenses.length === 0 && (
               <div className="text-center py-8 bg-slate-100 rounded-lg text-slate-400 text-sm">
                 No repairs logged yet.
               </div>
             )}

             <div className="space-y-3">
               {car.expenses.map((expense, idx) => (
                 <div key={expense.id} className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm relative">
                    <button 
                      type="button" 
                      onClick={() => removeExpense(idx)}
                      className="absolute top-2 right-2 text-slate-300 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    
                    <div className="grid grid-cols-[2fr_1fr] gap-2 mb-2 pr-6">
                      <input 
                        type="text" 
                        placeholder="Description"
                        className="text-sm font-medium border-b border-slate-200 focus:border-blue-500 outline-none pb-1"
                        value={expense.description}
                        onChange={e => updateExpense(idx, 'description', e.target.value)}
                      />
                      <select 
                        className="text-xs text-slate-500 bg-transparent outline-none"
                        value={expense.category}
                        onChange={e => updateExpense(idx, 'category', e.target.value)}
                      >
                        <option value="Parts">Parts</option>
                        <option value="Labor">Labor</option>
                        <option value="Detailing">Detailing</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-3">
                      <div>
                        <label className="text-[10px] uppercase text-slate-400 font-bold">Estimated</label>
                        <div className="flex items-center">
                          <span className="text-slate-400 text-xs mr-1">{CURRENCIES.find(c => c.code === currency)?.symbol}</span>
                          <input 
                            type="number" 
                            className="w-full text-sm p-1 bg-slate-50 rounded"
                            value={expense.estimatedCost === 0 ? '' : expense.estimatedCost}
                            onChange={e => updateExpense(idx, 'estimatedCost', parseFloat(e.target.value) || 0)}
                            placeholder="0"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] uppercase text-slate-400 font-bold flex items-center gap-1">
                          Actual
                          {expense.actualCost > expense.estimatedCost && expense.estimatedCost > 0 && (
                            <AlertTriangle className="w-3 h-3 text-red-500" />
                          )}
                        </label>
                        <div className="flex items-center">
                          <span className="text-slate-400 text-xs mr-1">{CURRENCIES.find(c => c.code === currency)?.symbol}</span>
                          <input 
                            type="number" 
                            className={`w-full text-sm p-1 rounded font-medium ${
                              expense.actualCost > expense.estimatedCost && expense.estimatedCost > 0
                                ? 'bg-red-50 text-red-600'
                                : expense.actualCost > 0 ? 'bg-green-50 text-green-600' : 'bg-slate-50'
                            }`}
                            value={expense.actualCost === 0 ? '' : expense.actualCost}
                            onChange={e => updateExpense(idx, 'actualCost', parseFloat(e.target.value) || 0)}
                            placeholder="0"
                          />
                        </div>
                      </div>
                    </div>
                 </div>
               ))}
             </div>
             
             <div className="pt-4 mt-4 border-t border-slate-200 grid grid-cols-2 gap-4 text-xs">
                <div>
                   <span className="text-slate-500">Total Est: </span>
                   <span className="font-bold">{formatCurrency(financials.estimatedRepairs, currency)}</span>
                </div>
                <div className="text-right">
                   <span className="text-slate-500">Total Actual: </span>
                   <span className="font-bold">{formatCurrency(financials.actualRepairs, currency)}</span>
                </div>
             </div>
          </div>
        )}

        {activeTab === 'sale' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
             <FinancialInput 
              label="List Price" 
              value={car.listPrice || 0} 
              onChange={v => setCar({...car, listPrice: v})}
              currency={currency}
            />
            <FinancialInput 
              label="Sold Price" 
              value={car.salePrice || 0} 
              onChange={v => setCar({...car, salePrice: v})}
              currency={currency}
            />
            <FinancialInput 
              label="Platform Fees" 
              value={car.platformFees || 0} 
              onChange={v => setCar({...car, platformFees: v})}
              currency={currency}
            />
            
            <div className="mt-8 bg-slate-50 p-4 rounded-xl border border-slate-200">
               <h4 className="text-sm font-bold text-slate-700 uppercase mb-3">Profit Analysis</h4>
               <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Total Costs</span>
                    <span>{formatCurrency(financials.actualTotalCost, currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Sale Price</span>
                    <span>{formatCurrency(car.salePrice || 0, currency)}</span>
                  </div>
                  <div className="border-t border-slate-200 my-2 pt-2 flex justify-between font-bold text-lg">
                    <span>Net Profit</span>
                    <span className={financials.realizedProfit >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {formatCurrency(financials.realizedProfit, currency)}
                    </span>
                  </div>
                  <div className="text-right text-xs text-slate-400">
                     ROI: {financials.roi.toFixed(1)}%
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>

      <button 
        type="submit" 
        className="mt-6 w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
      >
        <Save className="w-5 h-5" />
        Save Vehicle
      </button>
    </form>
  );
};
