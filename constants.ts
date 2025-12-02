import { CurrencyCode, CarStatus } from './types';

export const CURRENCIES: { code: CurrencyCode; symbol: string }[] = [
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
  { code: 'ZAR', symbol: 'R' },
  { code: 'JPY', symbol: '¥' },
];

export const STATUS_COLORS: Record<CarStatus, string> = {
  [CarStatus.ACQUIRED]: 'bg-blue-100 text-blue-800 border-blue-200',
  [CarStatus.IN_PREP]: 'bg-amber-100 text-amber-800 border-amber-200',
  [CarStatus.LISTED]: 'bg-purple-100 text-purple-800 border-purple-200',
  [CarStatus.SOLD]: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export const formatCurrency = (amount: number, currency: CurrencyCode): string => {
  const symbol = CURRENCIES.find(c => c.code === currency)?.symbol || '$';
  return `${symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
};

export const calculateCarFinancials = (car: any) => {
  const totalPurchase = (car.purchasePrice || 0) + (car.purchaseFees || 0) + (car.towingCost || 0);
  
  const estimatedRepairs = car.expenses.reduce((sum: number, item: any) => sum + (item.estimatedCost || 0), 0);
  const actualRepairs = car.expenses.reduce((sum: number, item: any) => sum + (item.actualCost || 0), 0);
  
  const projectedTotalCost = totalPurchase + estimatedRepairs + (car.platformFees || 0);
  const actualTotalCost = totalPurchase + actualRepairs + (car.platformFees || 0);
  
  const projectedProfit = (car.listPrice || car.salePrice || 0) - projectedTotalCost;
  const realizedProfit = (car.salePrice || 0) - actualTotalCost;
  
  const roi = actualTotalCost > 0 ? (realizedProfit / actualTotalCost) * 100 : 0;

  return {
    totalPurchase,
    estimatedRepairs,
    actualRepairs,
    projectedTotalCost,
    actualTotalCost,
    projectedProfit,
    realizedProfit,
    roi
  };
};
