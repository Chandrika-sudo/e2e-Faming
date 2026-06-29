import React, { useState, useEffect } from 'react';
import { useAppStore } from './store/appStore.js';
import Splash from './pages/Splash.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import RoleSelect from './pages/RoleSelect.jsx';
import FarmerDashboard from './pages/FarmerDashboard.jsx';
import BuyerDashboard from './pages/BuyerDashboard.jsx';

export default function App() {
  const { user, currentRoleView, logout, setRoleView } = useAppStore();
  const [screen, setScreen] = useState('splash');

  // Handle routing / persistent screens on load or auth updates
  useEffect(() => {
    if (user) {
      if (currentRoleView === 'farmer' && user.roles.includes('farmer')) {
        setScreen('farmer');
      } else if (currentRoleView === 'buyer' && user.roles.includes('buyer')) {
        setScreen('buyer');
      } else {
        setScreen('role-select');
      }
    } else {
      setScreen('splash');
    }
  }, [user, currentRoleView]);

  const handleLogout = () => {
    logout();
    setScreen('splash');
  };

  const handleSwitchToBuyer = () => {
    setRoleView('buyer');
    setScreen('buyer');
  };

  const handleSwitchToFarmer = () => {
    setRoleView('farmer');
    setScreen('farmer');
  };

  // Route switches
  if (screen === 'splash') {
    return <Splash onNavigate={setScreen} />;
  }
  if (screen === 'login') {
    return <Login onNavigate={setScreen} onLoginSuccess={() => setScreen('role-select')} />;
  }
  if (screen === 'register') {
    return <Register onNavigate={setScreen} onRegisterSuccess={() => setScreen('role-select')} />;
  }
  if (screen === 'role-select') {
    return <RoleSelect onSelectRole={(role) => setScreen(role)} />;
  }
  if (screen === 'farmer') {
    return <FarmerDashboard onLogout={handleLogout} onSwitchToBuyer={handleSwitchToBuyer} />;
  }
  if (screen === 'buyer') {
    return <BuyerDashboard onLogout={handleLogout} onSwitchToFarmer={handleSwitchToFarmer} />;
  }

  return <Splash onNavigate={setScreen} />;
}
