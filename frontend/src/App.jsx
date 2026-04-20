import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './features/dashboard/Dashboard';
import DataManagement from './features/data/DataManagement';
import Analytics from './features/analytics/Analytics';
import ChatbotWidget from './features/chatbot/ChatbotWidget';

const App = () => {
  return (
    <AppProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<DataManagement />} />
            <Route path="/orders" element={<DataManagement />} />
            <Route path="/products" element={<DataManagement />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<div className="glass-card p-12 text-center text-slate-500">Settings Page Placeholder</div>} />
          </Routes>
          <ChatbotWidget />
        </MainLayout>
      </Router>
    </AppProvider>
  );
};

export default App;
