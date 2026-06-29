import React, { useState } from 'react';
import { Button, Card, CardContent, CardHeader, CardTitle, CardDescription, Input, Label, Alert, AlertDescription } from '../components/ShadcnUI.jsx';
import { useAppStore } from '../store/appStore.js';
import api from '../services/api.js';
import { Sprout, Lock, Mail, Phone, User, Loader2, ArrowLeft, Shield } from 'lucide-react';

export default function Register({ onNavigate, onRegisterSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [roleSelection, setRoleSelection] = useState('buyer'); // 'buyer' or 'farmer'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [useSimulation, setUseSimulation] = useState(false);
  const setAuth = useAppStore((state) => state.setAuth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const roles = roleSelection === 'farmer' ? ['buyer', 'farmer'] : ['buyer'];

    if (useSimulation) {
      setTimeout(() => {
        const dummyUser = {
          _id: 'sim_user_' + Math.random().toString(36).substr(2, 9),
          name: name || 'Anonymous Trader',
          email: email || 'user@example.com',
          phone: phone || '9988776655',
          roles: roles,
          isVerifiedFarmer: roleSelection === 'farmer',
        };
        setAuth(dummyUser, 'simulated_access_token', 'simulated_refresh_token');
        setLoading(false);
        onRegisterSuccess();
      }, 800);
      return;
    }

    try {
      const response = await api.post('/auth/register', {
        name,
        email,
        phone,
        password,
        roles,
      });
      const { accessToken, refreshToken, ...user } = response.data;
      setAuth(user, accessToken, refreshToken);
      onRegisterSuccess();
    } catch (err) {
      console.error('Registration error:', err);
      const errMsg = err.response?.data?.message || 'Failed to connect to database. Would you like to register in Sandbox Mode?';
      setError(errMsg);
      if (err.code === 'ERR_NETWORK' || !err.response) {
        setUseSimulation(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 via-slate-50 to-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
      <button 
        onClick={() => onNavigate('splash')} 
        className="absolute top-6 left-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back to home
      </button>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="bg-emerald-600 p-3 rounded-2xl text-white shadow-lg shadow-emerald-600/20">
            <Sprout className="h-8 w-8" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-display font-extrabold text-slate-900 tracking-tight">
          Create Trade Account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Already registered?{' '}
          <button 
            onClick={() => onNavigate('login')} 
            className="font-medium text-emerald-600 hover:text-emerald-500 underline underline-offset-4"
          >
            Sign in here
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="border-slate-200/80 shadow-md">
          <CardHeader>
            <CardTitle className="text-xl text-center">Join E2E Farming</CardTitle>
            <CardDescription className="text-center text-xs">
              Complete registration to start trading crops securely
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant={useSimulation ? 'warning' : 'destructive'} className="mb-4">
                <AlertDescription className="text-xs">
                  {error}
                  {useSimulation && (
                    <button 
                      onClick={() => setError('')} 
                      className="block mt-2 font-semibold underline text-slate-900"
                    >
                      Acknowledge and Create Sandbox Account
                    </button>
                  )}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ramesh Kumar"
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="email">Email address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="farmer@example.com"
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    id="phone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-9"
                  />
                </div>
              </div>

              {/* Roles Option */}
              <div className="space-y-2 pt-2">
                <Label>What is your primary trading goal?</Label>
                <div className="grid grid-cols-2 gap-3">
                  <div 
                    onClick={() => setRoleSelection('buyer')}
                    className={`cursor-pointer p-3 rounded-xl border text-center transition-all ${
                      roleSelection === 'buyer' 
                        ? 'border-blue-500 bg-blue-50/50 text-blue-900 font-semibold' 
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xl mb-1">🛒</div>
                    <div className="text-xs font-semibold">Wholesale Buyer</div>
                    <div className="text-[10px] opacity-80 mt-1">Acquire crops</div>
                  </div>

                  <div 
                    onClick={() => setRoleSelection('farmer')}
                    className={`cursor-pointer p-3 rounded-xl border text-center transition-all ${
                      roleSelection === 'farmer' 
                        ? 'border-emerald-500 bg-emerald-50/50 text-emerald-950 font-semibold' 
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xl mb-1">🌾</div>
                    <div className="text-xs font-semibold">Farmer & Reseller</div>
                    <div className="text-[10px] opacity-80 mt-1">Sell & trade crops</div>
                  </div>
                </div>
              </div>

              {useSimulation && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-xs text-amber-800">
                  ⚠️ Sandbox Mode activated (simulates successful signup and registers bypass credentials).
                </div>
              )}

              <Button type="submit" className="w-full h-11" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  'Register and Continue'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
