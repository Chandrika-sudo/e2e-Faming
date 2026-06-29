import React, { useState } from 'react';
import { Button, Card, CardContent, CardHeader, CardTitle, CardDescription, Input, Label, Alert, AlertDescription } from '../components/ShadcnUI.jsx';
import { useAppStore } from '../store/appStore.js';
import api from '../services/api.js';
import { Sprout, Lock, Mail, Loader2, ArrowLeft } from 'lucide-react';

export default function Login({ onNavigate, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [useSimulation, setUseSimulation] = useState(false);
  const setAuth = useAppStore((state) => state.setAuth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (useSimulation) {
      // Simulate login for instant preview
      setTimeout(() => {
        const dummyUser = {
          _id: 'sim_user_123',
          name: 'Ramesh Kumar (Simulated)',
          email: email || 'farmer@example.com',
          phone: '9876543210',
          roles: email.includes('buyer') ? ['buyer'] : ['buyer', 'farmer'],
          isVerifiedFarmer: true,
        };
        setAuth(dummyUser, 'simulated_access_token', 'simulated_refresh_token');
        setLoading(false);
        onLoginSuccess();
      }, 800);
      return;
    }

    try {
      const response = await api.post('/auth/login', { email, password });
      const { accessToken, refreshToken, ...user } = response.data;
      setAuth(user, accessToken, refreshToken);
      onLoginSuccess();
    } catch (err) {
      console.error('Login error:', err);
      const errMsg = err.response?.data?.message || 'Failed to connect to server. Would you like to use Simulation Mode to preview?';
      setError(errMsg);
      // If server is not responding, suggest Simulation Mode
      if (err.code === 'ERR_NETWORK' || !err.response) {
        setUseSimulation(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (role) => {
    setEmail(role === 'farmer' ? 'farmer@example.com' : 'buyer@example.com');
    setPassword('password123');
    setUseSimulation(true);
    setError('Simulation Mode enabled for quick login!');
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
          Welcome Back
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Or{' '}
          <button 
            onClick={() => onNavigate('register')} 
            className="font-medium text-emerald-600 hover:text-emerald-500 underline underline-offset-4"
          >
            create a new trade account
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="border-slate-200/80 shadow-md">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl text-center">Account Sign In</CardTitle>
            <CardDescription className="text-center text-xs">
              Access your customized dashboard and live Mandi tracker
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
                      Dismiss and Login via Simulator
                    </button>
                  )}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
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

              {useSimulation && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-xs text-amber-800 flex items-center justify-between">
                  <span>⚙️ Simulation Mode enabled</span>
                  <button 
                    type="button"
                    onClick={() => setUseSimulation(false)} 
                    className="underline font-bold text-amber-950"
                  >
                    Use Live API
                  </button>
                </div>
              )}

              <Button type="submit" className="w-full h-11" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-slate-400">Quick Sandbox Login</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button type="button" variant="outline" size="sm" onClick={() => handleQuickLogin('farmer')}>
                👨‍🌾 Farmer Sim
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={() => handleQuickLogin('buyer')}>
                🛒 Buyer Sim
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
