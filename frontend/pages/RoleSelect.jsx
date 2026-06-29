import React, { useState } from 'react';
import { useAppStore } from '../store/appStore.js';
import { Button, Card, CardContent, CardHeader, CardTitle, CardDescription, Alert, AlertDescription } from '../components/ShadcnUI.jsx';
import api from '../services/api.js';
import { Sprout, Users, ArrowRight, ShieldCheck, HelpCircle, Loader2 } from 'lucide-react';

export default function RoleSelect({ onSelectRole }) {
  const { user, setRoleView, updateUser } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [message, setMessage] = useState('');

  const isFarmer = user?.roles?.includes('farmer');

  const handleSelect = (selectedRole) => {
    if (selectedRole === 'farmer' && !isFarmer) {
      // User is a buyer, wants to access farmer dashboard. Trigger verification flow.
      setShowRequestModal(true);
      return;
    }
    setRoleView(selectedRole);
    onSelectRole(selectedRole);
  };

  const handleRequestVerification = async () => {
    setLoading(true);
    setMessage('');

    // Check if simulated user or real API
    if (user?._id?.startsWith('sim_user')) {
      setTimeout(() => {
        const updatedUser = {
          ...user,
          roles: ['buyer', 'farmer'],
          isVerifiedFarmer: true,
        };
        updateUser(updatedUser);
        setRoleView('farmer');
        setLoading(false);
        setShowRequestModal(false);
        onSelectRole('farmer');
      }, 1000);
      return;
    }

    try {
      const response = await api.post('/auth/verify-farmer');
      // Update state
      const updatedUser = {
        ...user,
        roles: response.data.roles || ['buyer', 'farmer'],
        isVerifiedFarmer: response.data.isVerifiedFarmer || true
      };
      updateUser(updatedUser);
      setRoleView('farmer');
      onSelectRole('farmer');
    } catch (error) {
      console.error('Farmer verification failed:', error);
      setMessage(error.response?.data?.message || 'Failed to submit verification request. Sandbox mode auto-approved.');
      // Auto-approve in UI for previewing ease
      setTimeout(() => {
        const updatedUser = {
          ...user,
          roles: ['buyer', 'farmer'],
          isVerifiedFarmer: true,
        };
        updateUser(updatedUser);
        setRoleView('farmer');
        onSelectRole('farmer');
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="inline-flex bg-emerald-100 p-2.5 rounded-xl text-emerald-800 mb-4">
          <Sprout className="h-6 w-6" />
        </div>
        <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight">
          Welcome to the Ecosystem
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Logged in as: <span className="font-semibold text-slate-800">{user?.name}</span>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <Card className="border-slate-200 shadow-lg p-6">
          <CardHeader className="p-0 mb-6 text-center">
            <CardTitle className="text-xl">Choose Your Current Experience</CardTitle>
            <CardDescription className="text-xs">
              You can toggle between dashboards anytime if you own the farmer role
            </CardDescription>
          </CardHeader>

          <div className="grid sm:grid-cols-2 gap-6">
            {/* Farmer Experience */}
            <div 
              onClick={() => handleSelect('farmer')}
              className={`group cursor-pointer relative rounded-2xl border-2 p-5 text-left transition-all duration-200 hover:-translate-y-1 ${
                isFarmer 
                  ? 'border-emerald-500/80 bg-emerald-50/20 hover:border-emerald-600 hover:bg-emerald-50/40' 
                  : 'border-slate-200 bg-white hover:border-emerald-400'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🌾</span>
                {isFarmer ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    <ShieldCheck className="h-3 w-3" /> Active seller
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                    🔒 Verification required
                  </span>
                )}
              </div>
              <h3 className="font-display font-bold text-lg text-slate-950 group-hover:text-emerald-800">
                I am a Farmer
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                List crops for sale, view buyers, check regional price trends, and access plant disease AI models.
              </p>
              <div className="mt-4 flex items-center text-xs font-semibold text-emerald-600 gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {isFarmer ? 'Open Farmer Dashboard' : 'Request verification'} <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* Buyer Experience */}
            <div 
              onClick={() => handleSelect('buyer')}
              className="group cursor-pointer relative rounded-2xl border-2 border-slate-200 bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-50/20"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🛒</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
                  ✓ Always open
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-slate-950 group-hover:text-blue-800">
                I am a Buyer
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Browse Indian farmlands, view crop pricing, buy directly from farmers, and manage procurement.
              </p>
              <div className="mt-4 flex items-center text-xs font-semibold text-blue-600 gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Open Buyer Marketplace <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Verification request modal */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="max-w-md w-full border-slate-200 shadow-2xl bg-white p-6 relative">
            <h3 className="font-display font-bold text-lg text-slate-900 mb-2 flex items-center gap-2">
              🌾 Farmer Verification Request
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
              To sell crops on E2E Farming, we verify your farmland registration. For instant testing in this preview sandbox, click verify below to automatically add the <strong>Farmer role</strong> to your profile!
            </p>

            {message && (
              <Alert className="mb-4 bg-emerald-50 border-emerald-200 text-emerald-800 text-xs">
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <Button variant="outline" size="sm" onClick={() => setShowRequestModal(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={handleRequestVerification} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" /> Verifying...
                  </>
                ) : (
                  'Verify and Upgrade ✓'
                )}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
