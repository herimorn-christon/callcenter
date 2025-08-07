import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CallManagement from './pages/CallManagement';
import AIInsights from './pages/AIInsights';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/calls" element={<CallManagement />} />
          <Route path="/ai" element={<AIInsights />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;