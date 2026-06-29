import React from 'react';
import { Button, Card, CardContent } from '../components/ShadcnUI.jsx';
import { 
  Sprout, 
  TrendingUp, 
  ShieldCheck, 
  ShoppingBag, 
  ArrowRight, 
  Users, 
  MapPin, 
  Bot 
} from 'lucide-react';

export default function Splash({ onNavigate }) {
  const stats = [
    { crop: 'Wheat', price: '₹24/kg', trend: '+8.5%', up: true, emoji: '🌾' },
    { crop: 'Basmati Rice', price: '₹55/kg', trend: '+4.2%', up: true, emoji: '🍚' },
    { crop: 'Tomatoes', price: '₹32/kg', trend: '-2.1%', up: false, emoji: '🍅' },
    { crop: 'Nashik Onions', price: '₹28/kg', trend: '+12.0%', up: true, emoji: '🧅' },
    { crop: 'Mangoes', price: '₹90/kg', trend: '+15.4%', up: true, emoji: '🥭' },
    { crop: 'Potatoes', price: '₹18/kg', trend: '-1.4%', up: false, emoji: '🥔' },
  ];

  const features = [
    {
      icon: <Users className="h-6 w-6 text-emerald-600" />,
      title: 'Middlemen-Free Trade',
      desc: 'Connect directly with verified farmers. No hidden broker commissions or unfair pricing.'
    },
    {
      icon: <Bot className="h-6 w-6 text-blue-600" />,
      title: 'AI Crop Assistant',
      desc: 'Predict accurate price fluctuations, detect leaf diseases instantly, and forecast seasonal yields.'
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-emerald-600" />,
      title: 'Verified Profiles',
      desc: 'All farmers go through government certificate validation for authenticated secure trades.'
    },
    {
      icon: <ShoppingBag className="h-6 w-6 text-blue-600" />,
      title: 'Instant Invoicing',
      desc: 'One-click orders with clear transparent digital bills, automatic tracking, and simple receipts.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/70 via-slate-50 to-slate-50">
      {/* Header navbar */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between border-b border-emerald-100/40 bg-white/40 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-md shadow-emerald-600/10">
            <Sprout className="h-6 w-6" />
          </div>
          <div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">E2E Farming</span>
            <span className="block text-[10px] uppercase tracking-wider font-semibold text-emerald-600">CropConnect Engine</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => onNavigate('login')}>
            Sign In
          </Button>
          <Button size="sm" onClick={() => onNavigate('register')}>
            Join Now
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100/80 text-emerald-800 text-xs font-semibold mb-6 shadow-sm border border-emerald-200/50">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>India's Leading Direct Agri-Trading Hub</span>
        </div>
        
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.15]">
          Direct Trade Between <span className="text-emerald-600">Farmers</span> & <span className="text-blue-600">Buyers</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          E2E Farming cuts out the middleman, ensuring farmers earn better profits while wholesale buyers acquire fresh, quality yields at the absolute fairest market rates.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
          <Button className="w-full sm:w-auto h-12 text-base font-semibold gap-2" size="lg" onClick={() => onNavigate('register')}>
            Start Trading <ArrowRight className="h-5 w-5" />
          </Button>
          <Button className="w-full sm:w-auto h-12 text-base font-semibold text-slate-700" variant="outline" size="lg" onClick={() => onNavigate('login')}>
            Sign In to Dashboard
          </Button>
        </div>

        {/* Live Ticker */}
        <div className="mb-16">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 text-center">
            🔥 Live Regional Crop Mandi Prices
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {stats.map((item, idx) => (
              <Card key={idx} className="border-slate-100 hover:scale-105 duration-200">
                <CardContent className="p-3 text-center">
                  <div className="text-2xl mb-1">{item.emoji}</div>
                  <div className="font-semibold text-sm text-slate-900 truncate">{item.crop}</div>
                  <div className="font-bold text-base text-emerald-600 mt-1">{item.price}</div>
                  <div className={`text-[10px] font-bold mt-0.5 ${item.up ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {item.trend} {item.up ? '▲' : '▼'}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Features Bento */}
        <div className="border-t border-slate-200/60 pt-16 text-left">
          <h3 className="font-display text-2xl font-bold text-slate-900 text-center mb-2">
            Why Choose the E2E Farming Ecosystem?
          </h3>
          <p className="text-sm text-slate-500 text-center max-w-md mx-auto mb-12">
            Packed with smart agricultural technologies to support reliable and data-driven crop trade.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feat, idx) => (
              <Card key={idx} className="border-slate-200/50 bg-white/60 backdrop-blur-sm shadow-sm hover:shadow-md duration-200">
                <CardContent className="p-6 flex gap-4">
                  <div className="p-3 rounded-xl bg-slate-50 h-fit border border-slate-100 shadow-sm">
                    {feat.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-base text-slate-900 mb-1">
                      {feat.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-10 mt-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sprout className="h-5 w-5 text-emerald-600" />
            <span className="font-display font-bold text-slate-800 text-lg">E2E Farming</span>
          </div>
          <p className="text-xs text-slate-400">
            Inspired by CropConnect workflows. All crop analytics, disease detectors, and yield projections are simulated model-approximations.
          </p>
          <div className="text-[11px] text-slate-400 mt-6">
            © 2026 E2E Farming Inc. Connecting farmers and direct agro-buyers across Indian regions.
          </div>
        </div>
      </footer>
    </div>
  );
}
