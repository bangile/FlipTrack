import { Car, CarStatus } from '../types';

// In a real app, this would be initialized with Firebase
const STORAGE_KEY = 'flip_track_inventory_v1';

export const getCars = (): Car[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveCar = (car: Car): void => {
  const cars = getCars();
  const existingIndex = cars.findIndex(c => c.id === car.id);
  
  if (existingIndex >= 0) {
    cars[existingIndex] = { ...car, updatedAt: new Date().toISOString() };
  } else {
    cars.push({ ...car, updatedAt: new Date().toISOString() });
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
};

export const deleteCar = (id: string): void => {
  const cars = getCars();
  const filtered = cars.filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const getDashboardStats = () => {
  const cars = getCars();
  const soldCars = cars.filter(c => c.status === CarStatus.SOLD);
  const activeCars = cars.filter(c => c.status !== CarStatus.SOLD);
  
  // Inventory Value (Purchase + Actual Repairs Spent so far)
  const totalInventoryValue = activeCars.reduce((sum, car) => {
    const repairs = car.expenses.reduce((s, e) => s + (e.actualCost || 0), 0);
    return sum + car.purchasePrice + car.purchaseFees + car.towingCost + repairs;
  }, 0);

  // Net Profit YTD (Sold cars only)
  const netProfitYTD = soldCars.reduce((sum, car) => {
    const totalCost = car.purchasePrice + car.purchaseFees + car.towingCost + 
                      car.expenses.reduce((s, e) => s + (e.actualCost || 0), 0) + 
                      (car.platformFees || 0);
    return sum + ((car.salePrice || 0) - totalCost);
  }, 0);

  // Average ROI (Sold cars only)
  let totalRoi = 0;
  soldCars.forEach(car => {
    const totalCost = car.purchasePrice + car.purchaseFees + car.towingCost + 
                      car.expenses.reduce((s, e) => s + (e.actualCost || 0), 0) + 
                      (car.platformFees || 0);
    const profit = (car.salePrice || 0) - totalCost;
    if (totalCost > 0) {
      totalRoi += (profit / totalCost);
    }
  });
  
  const averageRoi = soldCars.length > 0 ? (totalRoi / soldCars.length) * 100 : 0;

  return {
    totalInventoryValue,
    netProfitYTD,
    activeFlipsCount: activeCars.length,
    averageRoi
  };
};

export const seedData = () => {
  if (getCars().length === 0) {
    const demoCars: Car[] = [
      {
        id: '1',
        make: 'Honda',
        model: 'Civic',
        year: 2015,
        status: CarStatus.IN_PREP,
        purchasePrice: 4500,
        purchaseFees: 300,
        towingCost: 150,
        expenses: [
          { id: 'e1', description: 'Brake Pads', category: 'Parts', estimatedCost: 200, actualCost: 220 },
          { id: 'e2', description: 'Detailing', category: 'Detailing', estimatedCost: 150, actualCost: 150 }
        ],
        dateAcquired: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '2',
        make: 'Toyota',
        model: 'Camry',
        year: 2012,
        status: CarStatus.SOLD,
        purchasePrice: 3000,
        purchaseFees: 250,
        towingCost: 0,
        expenses: [
          { id: 'e3', description: 'Paint correction', category: 'Labor', estimatedCost: 500, actualCost: 450 }
        ],
        listPrice: 5500,
        salePrice: 5400,
        platformFees: 100,
        dateAcquired: new Date(Date.now() - 86400000 * 30).toISOString(),
        dateSold: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoCars));
  }
};
