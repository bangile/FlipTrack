import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { CarList } from './components/CarList';
import { CarForm } from './components/CarForm';
import { Settings } from './components/Settings';
import { CurrencyCode } from './types';
import { getCars, getDashboardStats, seedData } from './services/storage';

const App: React.FC = () => {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [cars, setCars] = useState(getCars());
  const [stats, setStats] = useState(getDashboardStats());

  // Initial load
  useEffect(() => {
    seedData();
    refreshData();
  }, []);

  // Sync data function
  const refreshData = () => {
    setCars(getCars());
    setStats(getDashboardStats());
  };

  // Watch for router changes to refresh data (simple approach for this demo)
  // In a real app with Firestore, we'd use onSnapshot listeners.
  // We wrap Routes to trigger refresh on navigation in a more complex setup, 
  // but here we will rely on components calling saveCar then navigating.
  // To ensure the list updates when we come back, we can use an effect in the list component
  // or just pass a refresh trigger. 
  // For simplicity in this structure, we'll re-fetch in the render pass of the parent by 
  // listening to window storage events or just re-fetching in useEffect of child components.
  // Actually, let's just use a key on the routes to force re-render or a simple event bus.
  // Simpler: Passing refreshData to children isn't possible with standard Routes easily without wrapper.
  // Let's make the components fetch their own data on mount.
  // The 'cars' state here is mostly for the Dashboard which is a direct child.

  // Let's modify the flow: Components read from storage directly on mount.
  // App.tsx will just hold global prefs.
  
  // Re-thinking: Dashboard needs 'cars' passed to it to be reactive? 
  // Actually, let's just fetch in every component for this demo architecture (MPA style SPA).

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route 
            path="/" 
            element={<DashboardWrapper currency={currency} />} 
          />
          <Route 
            path="/inventory" 
            element={<InventoryWrapper currency={currency} />} 
          />
          <Route 
            path="/add" 
            element={<CarForm currency={currency} />} 
          />
          <Route 
            path="/edit/:id" 
            element={<CarForm currency={currency} />} 
          />
          <Route 
            path="/settings" 
            element={<Settings currency={currency} setCurrency={setCurrency} />} 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

// Wrappers to handle data fetching on mount so data is fresh after edits
const DashboardWrapper = ({ currency }: { currency: CurrencyCode }) => {
  const [data, setData] = useState({ cars: getCars(), stats: getDashboardStats() });
  
  // Refresh when focusing the window or mounting
  useEffect(() => {
    const load = () => setData({ cars: getCars(), stats: getDashboardStats() });
    load();
    window.addEventListener('focus', load);
    return () => window.removeEventListener('focus', load);
  }, []);

  return <Dashboard cars={data.cars} stats={data.stats} currency={currency} />;
};

const InventoryWrapper = ({ currency }: { currency: CurrencyCode }) => {
  const [cars, setCars] = useState(getCars());
  
  useEffect(() => {
    setCars(getCars());
  }, []);

  return <CarList cars={cars} currency={currency} />;
};

export default App;
