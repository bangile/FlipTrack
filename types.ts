export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'ZAR' | 'JPY';

export enum CarStatus {
  ACQUIRED = 'Acquired',
  IN_PREP = 'In Prep',
  LISTED = 'Listed',
  SOLD = 'Sold',
}

export type ExpenseCategory = 'Parts' | 'Labor' | 'Detailing' | 'Other';

export interface ExpenseItem {
  id: string;
  description: string;
  category: ExpenseCategory;
  estimatedCost: number;
  actualCost: number;
}

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  vin?: string;
  status: CarStatus;
  notes?: string;
  
  // Purchase Financials
  purchasePrice: number;
  purchaseFees: number; // Auction fees, etc.
  towingCost: number;
  
  // Repair Financials
  expenses: ExpenseItem[];
  
  // Sale Financials
  listPrice?: number;
  salePrice?: number;
  platformFees?: number; // Fees paid to sell platform
  
  // Dates
  dateAcquired: string; // ISO Date string
  dateSold?: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalInventoryValue: number;
  netProfitYTD: number;
  activeFlipsCount: number;
  averageRoi: number;
}
