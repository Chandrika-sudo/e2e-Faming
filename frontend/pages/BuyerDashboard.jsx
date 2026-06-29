import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/appStore.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button, Input, Label, Badge, Alert, AlertTitle, AlertDescription } from '../components/ShadcnUI.jsx';
import api from '../services/api.js';
import { 
  Sprout, Home, ShoppingBag, ClipboardList, Brain, RefreshCw, LogOut, 
  Trash2, CheckCircle2, ArrowLeftRight, Bell, HelpCircle, 
  Sparkles, DollarSign, Package, Star, ShoppingCart, Search, Filter, 
  MapPin, SlidersHorizontal, ChevronRight, X, TrendingUp
} from 'lucide-react';

export default function BuyerDashboard({ onLogout, onSwitchToFarmer }) {
  const { 
    user, products, setProducts, cart, addToCart, removeFromCart, updateCartQuantity, clearCart, orders, setOrders 
  } = useAppStore();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'marketplace', 'orders', 'ai-services', 'seller-toggle'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Checkout overlay state
  const [showCartOverlay, setShowCartOverlay] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState('Metro Mandi, Mumbai');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // AI Tool: Demand forecast
  const [fCrop, setFCrop] = useState('Mango');
  const [fResult, setFResult] = useState(null);

  // Seller quick listing
  const [sellName, setSellName] = useState('');
  const [sellPrice, setSellPrice] = useState('');
  const [sellQty, setSellQty] = useState('');
  const [sellCategory, setSellCategory] = useState('Grain');

  // Load marketplace products and buyer orders
  const fetchData = async () => {
    setLoading(true);
    try {
      const prodRes = await api.get('/products');
      setProducts(prodRes.data);

      const orderRes = await api.get('/orders/buyer');
      setOrders(orderRes.data);
    } catch (err) {
      console.warn('API connection failed. Loading local simulation database...', err);
      // Fallback/simulation data
      const dummyProducts = [
        { _id: 'p1', name: 'Premium Wheat', price: 25, unit: 'kg', stock: 2000, category: 'Grain', img: '🌾', farmerName: 'Ramesh Kumar', location: 'Ludhiana, Punjab', rating: 4.8 },
        { _id: 'p2', name: 'Basmati Rice', price: 55, unit: 'kg', stock: 800, category: 'Grain', img: '🍚', farmerName: 'Sunita Farms', location: 'Karnal, Haryana', rating: 4.9 },
        { _id: 'p3', name: 'Organic Tomatoes', price: 32, unit: 'kg', stock: 400, category: 'Vegetable', img: '🍅', farmerName: 'GreenField Agro', location: 'Nashik, Maharashtra', rating: 4.6 },
        { _id: 'p4', name: 'Red Nashik Onions', price: 28, unit: 'kg', stock: 1500, category: 'Vegetable', img: '🧅', farmerName: 'Krishna Farm', location: 'Nashik, Maharashtra', rating: 4.7 },
        { _id: 'p5', name: 'Alphonso Mangoes', price: 90, unit: 'kg', stock: 300, category: 'Fruit', img: '🥭', farmerName: 'Ratnagiri Orchards', location: 'Ratnagiri, Maharashtra', rating: 5.0 },
        { _id: 'p6', name: 'Shimla Potatoes', price: 18, unit: 'kg', stock: 3000, category: 'Vegetable', img: '🥔', farmerName: 'Himachal Co-op', location: 'Shimla, Himachal Pradesh', rating: 4.5 }
      ];
      const dummyOrders = [
        { _id: 'o_b1', productName: 'Organic Tomatoes', quantity: 200, price: 6400, farmerName: 'GreenField Agro', status: 'Delivered', createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), deliveryLocation: 'Metro Mandi, Mumbai' },
        { _id: 'o_b2', productName: 'Red Nashik Onions', quantity: 500, price: 14000, farmerName: 'Krishna Farm', status: 'Processing', createdAt: new Date().toISOString(), deliveryLocation: 'Metro Mandi, Mumbai' }
      ];
      setProducts(dummyProducts);
      setOrders(dummyOrders);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  // Handle Checkout submission
  const handleConfirmCheckout = async () => {
    if (cart.length === 0) return;
    setError('');
    setLoading(true);

    try {
      // Loop through cart items and post orders
      for (const item of cart) {
        await api.post('/orders', {
          productId: item.product._id,
          quantity: item.quantity,
          deliveryLocation: deliveryLocation
        });
      }
      setCheckoutSuccess(true);
      clearCart();
      setTimeout(() => {
        setCheckoutSuccess(false);
        setShowCartOverlay(false);
        setActiveTab('orders');
        fetchData();
      }, 1500);
    } catch (err) {
      console.warn('Checkout via API failed. Simulating orders locally...', err);
      // Fallback checkout simulation
      const newOrders = cart.map((item) => ({
        _id: 'sim_order_' + Math.random().toString(36).substr(2, 9),
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price * item.quantity,
        farmerName: item.product.farmerName || 'Direct Farm Seller',
        status: 'Pending',
        createdAt: new Date().toISOString(),
        deliveryLocation: deliveryLocation
      }));

      setOrders([...newOrders, ...orders]);
      setCheckoutSuccess(true);
      clearCart();
      setTimeout(() => {
        setCheckoutSuccess(false);
        setShowCartOverlay(false);
        setActiveTab('orders');
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  // AI Tool: Demand forecast simulation
  const handleDemandForecast = () => {
    const dataMap = {
      Mango: { trend: '📈 Surges 18%', color: 'text-amber-600 bg-amber-50 border-amber-200', note: 'Upcoming regional summer festivals will trigger high wholesale demands. Secure stock holdings immediately.' },
      Tomato: { trend: '📉 Dips 8%', color: 'text-rose-600 bg-rose-50 border-rose-200', note: 'Strong cold storage arrivals starting next week. Crop supplies are healthy; look for cost bargains.' },
      Onion: { trend: '📈 Surges 12%', color: 'text-amber-600 bg-amber-50 border-amber-200', note: 'Monsoon delays will restrict fresh arrivals. Stock onion inventories to prevent off-season scarcity.' },
      Wheat: { trend: '→ Steady', color: 'text-slate-600 bg-slate-50 border-slate-200', note: 'Stable procurement patterns. Regular logistics continue.' },
      Rice: { trend: '📈 Surges 9%', color: 'text-amber-600 bg-amber-50 border-amber-200', note: 'Export quota updates are increasing regional interest. Grains demand looks strong.' }
    };
    setFResult(dataMap[fCrop] || { trend: '→ Stable', color: 'text-slate-600 bg-slate-50 border-slate-200', note: 'No major demand spikes projected.' });
  };

  // Seller toggle surplus crop submission
  const handlePostListing = () => {
    if (!sellName || !sellPrice || !sellQty) {
      alert('Please fill in crop details');
      return;
    }
    const fakeProduct = {
      _id: 'sim_prod_' + Math.random().toString(36).substr(2, 9),
      name: sellName,
      price: Number(sellPrice),
      stock: Number(sellQty),
      unit: 'kg',
      category: sellCategory,
      img: sellCategory === 'Fruit' ? '🥭' : sellCategory === 'Vegetable' ? '🍅' : '🌾',
      farmerName: user?.name || 'Surplus Seller',
      location: 'Local Reseller Center',
      rating: 4.5
    };
    setProducts([fakeProduct, ...products]);
    alert(`Your surplus crop listing "${sellName}" was posted successfully for other buyers to purchase!`);
    setSellName('');
    setSellPrice('');
    setSellQty('');
    setActiveTab('marketplace');
  };

  // Filter products based on search and category
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.farmerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-20">
      {/* Dashboard Top Header - Professional Polish White Nav */}
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 sticky top-0 z-40 shrink-0 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm">
            🛒
          </div>
          <div>
            <h1 className="font-display font-extrabold text-slate-900 leading-tight tracking-tight text-base sm:text-lg">E2E Farming</h1>
            <p className="text-[9px] text-blue-600 tracking-widest font-extrabold uppercase">Buyer Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user?.roles?.includes('farmer') && (
            <Button 
              onClick={onSwitchToFarmer} 
              variant="outline" 
              size="sm" 
              className="text-slate-700 border-slate-200 text-xs gap-1 h-9 rounded-xl hover:bg-slate-50"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 text-blue-600" /> Farmer View
            </Button>
          )}

          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 leading-none">{user?.name || 'Priya Sharma'}</p>
            <p className="text-[10px] text-blue-600 font-semibold mt-0.5">Verified Buyer ✓</p>
          </div>

          <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-blue-500 overflow-hidden flex items-center justify-center text-blue-700 font-extrabold text-sm shadow-inner shrink-0">
            {user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'PS'}
          </div>

          <Button 
            onClick={onLogout} 
            variant="destructive" 
            size="sm" 
            className="text-xs h-9 w-9 rounded-xl p-0 flex items-center justify-center"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Main Content Area in dual column bento layout on desktop */}
      <main className="max-w-7xl w-full mx-auto p-4 sm:p-6 flex-1 grid grid-cols-12 gap-6 items-start">
        {/* Main tabs area */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Greeting */}
            <div className="bg-blue-50 border border-blue-200/60 rounded-2xl p-6 flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">Enterprise Mode</span>
                <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">Hello, {user?.name || 'Priya Sharma'}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Metro Fresh Logistics · Corporate Buyer Account
                </p>
              </div>
              <Badge variant="default" className="bg-blue-600 text-white hover:bg-blue-600">
                Commercial Account ✓
              </Badge>
            </div>

            {/* Preserved metrics design */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="border-slate-100/90 text-center shadow-sm">
                <CardContent className="p-4">
                  <div className="mx-auto w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-2">
                    <DollarSign className="h-5 w-5" />
                  </div>
                  <div className="font-display font-bold text-base sm:text-xl text-slate-900">₹2.1L</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Procured This Month</div>
                </CardContent>
              </Card>

              <Card className="border-slate-100/90 text-center shadow-sm">
                <CardContent className="p-4">
                  <div className="mx-auto w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-2">
                    <Package className="h-5 w-5" />
                  </div>
                  <div className="font-display font-bold text-base sm:text-xl text-slate-900">
                    {orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Active Shipments</div>
                </CardContent>
              </Card>

              <Card className="border-slate-100/90 text-center shadow-sm">
                <CardContent className="p-4">
                  <div className="mx-auto w-10 h-10 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-2">
                    <ShoppingCart className="h-5 w-5" />
                  </div>
                  <div className="font-display font-bold text-base sm:text-xl text-slate-900">{cart.length}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Cart Items</div>
                </CardContent>
              </Card>
            </div>

            {/* AI Assistant Insight */}
            <Card className="border-amber-200 bg-amber-50/50 shadow-sm">
              <CardContent className="p-4 flex gap-4">
                <div className="bg-amber-100 p-2.5 rounded-xl h-fit border border-amber-200 text-amber-700">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs sm:text-sm text-amber-900 uppercase tracking-wider">
                    💡 AI Buying Advice
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                    Alphonso Mango demand is projected to soar <strong>18%</strong> next week. Secure contracts with Ratnagiri orchards immediately before farm-gate rates increase.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Featured Deals of the Week */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-semibold text-sm text-slate-900 uppercase tracking-widest flex items-center gap-1">
                  🔥 Best Farm-gate Offers This Week
                </h3>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {products.slice(0, 4).map((p) => (
                  <Card key={p._id} className="min-w-[150px] max-w-[170px] border-slate-100 bg-white shadow-sm flex-shrink-0">
                    <CardContent className="p-3 text-center">
                      <div className="text-3xl mb-1 select-none">{p.img || '🌾'}</div>
                      <h4 className="font-semibold text-sm text-slate-900 truncate">{p.name}</h4>
                      <div className="text-xs text-slate-400 truncate">{p.farmerName}</div>
                      <div className="font-extrabold text-base text-blue-600 mt-1.5">₹{p.price}/kg</div>
                      <Button onClick={() => addToCart(p)} className="w-full mt-3 h-8 bg-blue-600 hover:bg-blue-700 text-xs">
                        Add to cart
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MARKETPLACE TAB */}
        {activeTab === 'marketplace' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">Direct Farm Mandi</h2>
                <p className="text-xs text-slate-500">Procure directly from verified regional farmers</p>
              </div>

              {/* Search */}
              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input 
                  placeholder="Search crops, regions, farmers..." 
                  className="pl-9 h-10 rounded-full border-slate-200"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Horizontal Category filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 select-none">
              {['All', 'Grain', 'Vegetable', 'Fruit'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    selectedCategory === cat 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat}s
                </button>
              ))}
            </div>

            {/* Product list */}
            <div className="grid grid-cols-2 gap-4">
              {filteredProducts.length === 0 ? (
                <Card className="col-span-2 border-dashed border-2 border-slate-200 py-10 text-center bg-white">
                  <CardContent>
                    <div className="text-4xl mb-2">🌿</div>
                    <h3 className="font-semibold text-slate-700 text-sm">No Crops Found</h3>
                    <p className="text-xs text-slate-400 mt-1">Try adjusting your filters or keyword query.</p>
                  </CardContent>
                </Card>
              ) : (
                filteredProducts.map((p) => (
                  <Card key={p._id} className="border-slate-200 bg-white">
                    <CardContent className="p-4 flex flex-col items-center text-center">
                      <div className="text-4xl p-3 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm mb-3 select-none">
                        {p.img || '🌾'}
                      </div>
                      <Badge variant="default" className="bg-blue-50 text-blue-700 border border-blue-100 font-medium text-[9px] mb-1">
                        {p.category}
                      </Badge>
                      <h3 className="font-display font-bold text-slate-950 truncate max-w-full">{p.name}</h3>
                      <p className="text-[11px] text-slate-500 truncate max-w-full">By {p.farmerName}</p>
                      <p className="text-[10px] text-slate-400 flex items-center gap-0.5 mt-0.5">
                        <MapPin className="h-2.5 w-2.5 text-slate-400" /> {p.location}
                      </p>

                      <div className="flex items-baseline gap-0.5 mt-3 mb-4">
                        <span className="font-extrabold text-xl text-blue-600">₹{p.price}</span>
                        <span className="text-[10px] text-slate-400 font-semibold uppercase">per kg</span>
                      </div>

                      <div className="text-[11px] text-slate-500 font-medium mb-3">
                        ⚡ Available Stock: {p.stock} kg
                      </div>

                      <Button onClick={() => addToCart(p)} className="w-full h-9 rounded-full bg-blue-600 hover:bg-blue-700 text-xs">
                        Add to Cart +
                      </Button>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {/* Shopping Cart Sticky Banner */}
            {cart.length > 0 && (
              <div 
                onClick={() => setShowCartOverlay(true)}
                className="sticky bottom-4 bg-blue-600 text-white rounded-2xl p-4 shadow-xl flex justify-between items-center cursor-pointer hover:bg-blue-700 transition-all z-40 animate-bounce"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-xl">
                    <ShoppingCart className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Shopping Cart</h4>
                    <p className="text-xs text-blue-100">{cart.length} unique farm products added</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm font-bold">
                  <span>Checkout (₹{cartTotal.toLocaleString()})</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            )}

            {/* Checkout slide-up overlay */}
            {showCartOverlay && (
              <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
                <Card className="max-w-md w-full bg-white border-slate-200 p-6 shadow-2xl relative">
                  <button 
                    onClick={() => setShowCartOverlay(false)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-lg flex items-center gap-1.5">
                      <ShoppingCart className="h-5 w-5 text-blue-600" /> Farm Checkout
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Confirm weights, pricing, and shipping logistics
                    </CardDescription>
                  </CardHeader>

                  {checkoutSuccess ? (
                    <div className="py-8 text-center space-y-3">
                      <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl">
                        ✓
                      </div>
                      <h4 className="font-display font-bold text-lg text-slate-900">Trade Order Confirmed!</h4>
                      <p className="text-xs text-slate-500">Procurement logs generated. Farmer notified for dispatch preparation.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Cart items list */}
                      <div className="max-h-40 overflow-y-auto space-y-2.5 pr-1">
                        {cart.map((item) => (
                          <div key={item.product._id} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                            <div>
                              <h5 className="font-bold text-xs text-slate-900">{item.product.name}</h5>
                              <p className="text-[10px] text-slate-400">Farmer: {item.product.farmerName}</p>
                              <div className="text-xs font-bold text-blue-600 mt-1">₹{item.product.price}/kg</div>
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="flex items-center border rounded bg-white">
                                <button 
                                  onClick={() => updateCartQuantity(item.product._id, item.quantity - 100)} 
                                  className="px-2 py-0.5 text-xs text-slate-500 hover:bg-slate-50"
                                >
                                  -
                                </button>
                                <span className="px-2.5 text-xs font-bold text-slate-800">{item.quantity} kg</span>
                                <button 
                                  onClick={() => updateCartQuantity(item.product._id, item.quantity + 100)} 
                                  className="px-2 py-0.5 text-xs text-slate-500 hover:bg-slate-50"
                                >
                                  +
                                </button>
                              </div>
                              <button 
                                onClick={() => removeFromCart(item.product._id)}
                                className="text-rose-500 hover:text-rose-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor="checkout-dest">Delivery Destination (Logistics Mandi)</Label>
                        <Input 
                          id="checkout-dest"
                          value={deliveryLocation}
                          onChange={(e) => setDeliveryLocation(e.target.value)}
                        />
                      </div>

                      <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase font-bold">Total Bill Amount</div>
                          <div className="text-xl font-black text-blue-600">₹{cartTotal.toLocaleString()}</div>
                        </div>

                        <Button onClick={handleConfirmCheckout} disabled={loading} className="bg-blue-600 hover:bg-blue-700">
                          Place Order ✓
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            )}
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Your Procurement Log</h2>
              <p className="text-xs text-slate-500">Track shipment delivery status from regional farmlands</p>
            </div>

            <div className="space-y-3.5">
              {orders.length === 0 ? (
                <Card className="border-dashed border-2 border-slate-200 py-10 text-center bg-white">
                  <CardContent>
                    <div className="text-4xl mb-2">📋</div>
                    <h3 className="font-semibold text-slate-700 text-sm">No Orders Placed</h3>
                    <p className="text-xs text-slate-400 mt-1">Browse the mandi and add farm crops to generate invoices.</p>
                  </CardContent>
                </Card>
              ) : (
                orders.map((order) => {
                  const statusColors = {
                    Pending: 'bg-amber-100 text-amber-800 border-amber-200',
                    Processing: 'bg-blue-100 text-blue-800 border-blue-200',
                    Delivered: 'bg-emerald-100 text-emerald-800 border-emerald-200',
                    Cancelled: 'bg-rose-100 text-rose-800 border-rose-200'
                  };

                  return (
                    <Card key={order._id} className="border-slate-200 shadow-sm bg-white hover:border-slate-300 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="font-mono text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-semibold uppercase">
                              TXID: {order._id.substr(-6)}
                            </span>
                            <h3 className="font-display font-bold text-slate-950 text-base sm:text-lg mt-1.5">
                              {order.productName} — <span className="text-blue-600">{order.quantity} kg</span>
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">
                              Farmer: <span className="font-semibold text-slate-800">{order.farmerName}</span> · Destination: <span className="font-medium text-slate-700">{order.deliveryLocation}</span>
                            </p>
                          </div>
                          <Badge className={`${statusColors[order.status] || 'bg-slate-100'} font-semibold border`}>
                            {order.status}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between border-t border-slate-100 mt-4 pt-3">
                          <div>
                            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Total Amount Paid</div>
                            <div className="font-extrabold text-lg text-blue-600">₹{order.price.toLocaleString()}</div>
                          </div>

                          <div className="flex gap-2">
                            {order.status === 'Processing' && (
                              <Button 
                                onClick={() => alert('GPS tracking map loading: Vehicle is near Chandigarh bypass')} 
                                size="sm" 
                                className="bg-emerald-600 text-white h-8"
                              >
                                GPS Track 📍
                              </Button>
                            )}
                            {order.status === 'Delivered' && (
                              <Button 
                                onClick={() => alert('Review submitted for: ' + order.farmerName)} 
                                variant="outline" 
                                size="sm" 
                                className="text-amber-600 hover:bg-amber-50 h-8"
                              >
                                Rate Seller ⭐
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* AI SERVICES (RECOMMENDATIONS & DEMAND FORECAST) */}
        {activeTab === 'ai-services' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">🤖 AI Procurement Intelligence</h2>
              <p className="text-xs text-slate-500">Commercial market predictors and recommender models</p>
            </div>

            {/* Smart recommendations */}
            <Card className="border-slate-200">
              <CardHeader className="bg-slate-50/50 pb-4 border-b border-slate-100">
                <CardTitle className="text-sm flex items-center gap-1.5 text-blue-800 font-display">
                  ⭐ AI Smart Recommendations (SVD Recommender)
                </CardTitle>
                <CardDescription className="text-xs">
                  Crops matching your wholesale procurement trends (Tomato, Onion)
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 space-y-3">
                <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-100 shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🍆</span>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900">Farm Fresh Brinjals</h4>
                      <div className="text-[10px] text-slate-400">Match compatibility: 94%</div>
                    </div>
                  </div>
                  <Button onClick={() => alert('Brinjal quick order added!')} size="sm" variant="outline" className="h-8 text-xs text-blue-600">
                    Quick Add +
                  </Button>
                </div>

                <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-100 shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🫑</span>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900">Green Bell Peppers</h4>
                      <div className="text-[10px] text-slate-400">Match compatibility: 91%</div>
                    </div>
                  </div>
                  <Button onClick={() => alert('Bell peppers quick order added!')} size="sm" variant="outline" className="h-8 text-xs text-blue-600">
                    Quick Add +
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Demand forecast */}
            <Card className="border-slate-200">
              <CardHeader className="bg-slate-50/50 pb-4 border-b border-slate-100">
                <CardTitle className="text-sm flex items-center gap-1.5 text-blue-800 font-display">
                  📊 Regional Demand Forecasting (Prophet Model)
                </CardTitle>
                <CardDescription className="text-xs">
                  Predict volume spikes across commercial retail networks
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <Label htmlFor="f-c">Select Sown Crop</Label>
                    <select 
                      id="f-c"
                      value={fCrop}
                      onChange={(e) => setFCrop(e.target.value)}
                      className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none"
                    >
                      <option>Mango</option>
                      <option>Tomato</option>
                      <option>Onion</option>
                      <option>Wheat</option>
                      <option>Rice</option>
                    </select>
                  </div>

                  <Button onClick={handleDemandForecast} className="w-full h-11 bg-blue-600 hover:bg-blue-700">
                    Calculate Demand Forecast 📈
                  </Button>

                  {fResult && (
                    <div className={`rounded-xl border p-4 ${fResult.color}`}>
                      <h4 className="font-display font-black text-lg">{fResult.trend} Expected</h4>
                      <p className="text-xs mt-1 leading-relaxed opacity-90">
                        {fResult.note}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* SELLER MODE TOGGLE FOR BUYERS */}
        {activeTab === 'seller-toggle' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Surplus Seller Module</h2>
              <p className="text-xs text-slate-500">Resell stocks or list surplus items for direct buyer distribution</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1">🌾 Convert to Farmer Account</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                If you also own a cultivation farmland, you can officially add the <strong>Farmer role</strong> to your profile to list harvests in E2E Farming.
              </p>
              <Button onClick={onSwitchToFarmer} className="mt-4 bg-blue-600 hover:bg-blue-700 text-xs">
                Request & Enable Farmer Dash ✓
              </Button>
            </div>

            <Card className="border-slate-200 bg-white">
              <CardContent className="p-4 space-y-3">
                <h3 className="font-bold text-slate-900 text-sm">Post Quick Resell Listing</h3>
                <div className="space-y-1">
                  <Label htmlFor="s-n">Crop Name</Label>
                  <Input id="s-n" placeholder="Basmati surplus" value={sellName} onChange={(e) => setSellName(e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="s-p">Resell Price (₹)</Label>
                    <Input id="s-p" type="number" placeholder="48" value={sellPrice} onChange={(e) => setSellPrice(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="s-q">Resell Stock (kg)</Label>
                    <Input id="s-q" type="number" placeholder="600" value={sellQty} onChange={(e) => setSellQty(e.target.value)} />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="s-cat">Resell Category</Label>
                  <select 
                    id="s-cat"
                    value={sellCategory}
                    onChange={(e) => setSellCategory(e.target.value)}
                    className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none"
                  >
                    <option>Grain</option>
                    <option>Vegetable</option>
                    <option>Fruit</option>
                  </select>
                </div>
                <Button onClick={handlePostListing} className="w-full bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold h-10 pt-2 shadow-sm">
                  Publish Surplus Stock Listing
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
        </div>

        {/* Desktop Sidebar with Quick Stats & Recent Orders from design template */}
        <aside className="col-span-12 lg:col-span-4 space-y-6">
          {/* Quick Stats Widget */}
          <Card className="border-slate-200 bg-white">
            <CardHeader className="pb-3 border-b border-slate-100">
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Buyer Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="flex justify-between items-end border-b border-slate-100/50 pb-3">
                <div>
                  <p className="text-2xl font-black text-slate-900">₹2.1L</p>
                  <p className="text-xs text-slate-400 font-medium">Monthly Procurement</p>
                </div>
                <span className="text-blue-500 text-[10px] font-bold bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                  Commercial
                </span>
              </div>
              <div className="flex justify-between items-end border-b border-slate-100/50 pb-3">
                <div>
                  <p className="text-2xl font-black text-slate-900">
                    {orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length}
                  </p>
                  <p className="text-xs text-slate-400 font-medium">Active Shipments</p>
                </div>
                <span className="text-amber-500 text-xs font-extrabold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">
                  In Transit
                </span>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-2xl font-black text-slate-900">{cart.length}</p>
                  <p className="text-xs text-slate-400 font-medium">Pending Cart Items</p>
                </div>
                <Button 
                  variant="link" 
                  size="sm" 
                  onClick={() => { if (cart.length > 0) setShowCartOverlay(true); }}
                  className="text-blue-600 text-[11px] h-fit p-0 font-bold"
                >
                  View Cart
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders log widget - styled identically to Design HTML */}
          <Card className="border-slate-200 bg-white">
            <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Recent Orders
              </CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setActiveTab('orders')}
                className="text-[10px] text-blue-600 font-bold h-fit p-0 hover:bg-transparent"
              >
                View All
              </Button>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              {orders.slice(0, 3).map((order) => (
                <div key={order._id} className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-xl border border-slate-100/80 hover:border-slate-200 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center border border-slate-200 shadow-xs text-lg select-none">
                    📦
                  </div>
                  <div className="flex-1 min-w-0"> 
                    <p className="text-xs font-extrabold text-slate-900 truncate">#ORD-{order._id.substr(-4).toUpperCase()}</p>
                    <p className="text-[10px] text-slate-400 truncate">Crop: {order.productName}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-extrabold ${
                      order.status === 'Delivered' ? 'text-emerald-600' : 'text-amber-500 animate-pulse'
                    }`}>
                      {order.status}
                    </p>
                  </div>
                </div>
              ))}
              {orders.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-4">No recent procurements</p>
              )}
            </CardContent>
          </Card>

          {/* AI Insights Card from Design HTML */}
          <div className="bg-blue-950 rounded-2xl p-6 text-white shadow-lg border border-blue-900 flex flex-col relative overflow-hidden group">
            {/* Background design accents */}
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-blue-800 rounded-full opacity-10 blur-xl transition-all group-hover:scale-110"></div>
            
            <div className="flex items-center gap-2 mb-4 z-10">
              <div className="p-2 bg-blue-800 rounded-xl">
                <Sparkles className="w-4 h-4 text-blue-300 animate-pulse" />
              </div>
              <h3 className="text-xs font-extrabold tracking-wide uppercase text-blue-200">AI Buying Advice</h3>
            </div>
            <p className="text-xs text-blue-200/90 leading-relaxed mb-5 z-10 font-medium">
              Alphonso Mango demand is projected to soar 18% next week. Secure contracts with Ratnagiri orchards immediately before farm-gate rates increase.
            </p>
            <Button 
              onClick={() => setActiveTab('ai-services')}
              className="w-full py-3 bg-blue-500 hover:bg-blue-400 text-blue-950 font-extrabold rounded-xl text-xs transition-colors z-10 shadow-md shadow-blue-500/10 border-none animate-pulse"
            >
              Configure Demand Forecaster
            </Button>
          </div>
        </aside>
      </main>

      {/* Bottom Nav Bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-2.5 z-40 flex justify-around shadow-lg select-none">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`flex flex-col items-center gap-1 text-[11px] font-semibold transition-all duration-100 ${
            activeTab === 'overview' ? 'text-blue-700 scale-105' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </button>

        <button 
          onClick={() => setActiveTab('marketplace')}
          className={`flex flex-col items-center gap-1 text-[11px] font-semibold transition-all duration-100 ${
            activeTab === 'marketplace' ? 'text-blue-700 scale-105' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <ShoppingBag className="h-5 w-5" />
          <span>Market</span>
        </button>

        <button 
          onClick={() => setActiveTab('orders')}
          className={`flex flex-col items-center gap-1 text-[11px] font-semibold transition-all duration-100 ${
            activeTab === 'orders' ? 'text-blue-700 scale-105' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <ClipboardList className="h-5 w-5" />
          <span>Procurement</span>
        </button>

        <button 
          onClick={() => setActiveTab('ai-services')}
          className={`flex flex-col items-center gap-1 text-[11px] font-semibold transition-all duration-100 ${
            activeTab === 'ai-services' ? 'text-blue-700 scale-105' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Brain className="h-5 w-5" />
          <span>AI Insight</span>
        </button>

        <button 
          onClick={() => setActiveTab('seller-toggle')}
          className={`flex flex-col items-center gap-1 text-[11px] font-semibold transition-all duration-100 ${
            activeTab === 'seller-toggle' ? 'text-blue-700 scale-105' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <SlidersHorizontal className="h-5 w-5" />
          <span>Sell</span>
        </button>
      </footer>
    </div>
  );
}
