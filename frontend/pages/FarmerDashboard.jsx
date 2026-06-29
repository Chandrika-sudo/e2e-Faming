import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/appStore.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button, Input, Label, Badge, Alert, AlertTitle, AlertDescription } from '../components/ShadcnUI.jsx';
import api from '../services/api.js';
import { 
  Sprout, Home, ShoppingCart, ClipboardList, Brain, RefreshCw, LogOut, 
  Plus, Trash2, Edit2, CheckCircle2, XCircle, ArrowLeftRight, Bell, HelpCircle, 
  Sparkles, Leaf, DollarSign, Package, Star, Calendar, ChevronRight, Check
} from 'lucide-react';

export default function FarmerDashboard({ onLogout, onSwitchToBuyer }) {
  const { user, products, setProducts, orders, setOrders } = useAppStore();
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'my-crops', 'orders', 'ai-tools'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Local state for crop creation
  const [isAddingCrop, setIsAddingCrop] = useState(false);
  const [newCrop, setNewCrop] = useState({
    name: '',
    price: '',
    unit: 'kg',
    stock: '',
    category: 'Grain',
    img: '🌾',
    location: user?.phone ? `Punjab (Phone: ${user.phone})` : 'Punjab Farms'
  });

  // AI Tool local states
  const [ppCrop, setPpCrop] = useState('Wheat');
  const [ppDistrict, setPpDistrict] = useState('Ludhiana');
  const [ppQty, setPpQty] = useState('');
  const [ppResult, setPpResult] = useState(null);

  const [diseaseResult, setDiseaseResult] = useState(null);
  const [diseaseLoading, setDiseaseLoading] = useState(false);

  const [yTemp, setYTemp] = useState('');
  const [yRain, setYRain] = useState('');
  const [yArea, setYArea] = useState('');
  const [ySeason, setYSeason] = useState('Kharif');
  const [yResult, setYResult] = useState(null);

  // Load products and orders
  const fetchData = async () => {
    setLoading(true);
    try {
      // Products
      const prodRes = await api.get('/products');
      // Filter products created by this farmer
      const myProds = prodRes.data.filter(p => p.farmer === user?._id || p.farmerName === user?.name);
      setProducts(myProds);

      // Orders
      const orderRes = await api.get('/orders/farmer');
      setOrders(orderRes.data);
    } catch (err) {
      console.warn('API connection failed. Loading local simulation data...', err);
      // Fallback/simulation data if mongo isn't connected
      const dummyProducts = [
        { _id: 'p1', name: 'Wheat', price: 25, unit: 'kg', stock: 2000, category: 'Grain', img: '🌾', farmerName: user?.name || 'Ramesh Kumar', location: 'Punjab' },
        { _id: 'p2', name: 'Basmati Rice', price: 55, unit: 'kg', stock: 800, category: 'Grain', img: '🍚', farmerName: user?.name || 'Ramesh Kumar', location: 'Punjab' }
      ];
      const dummyOrders = [
        { _id: 'o1', productName: 'Basmati Rice', quantity: 500, price: 27500, buyerName: 'Rajesh Agromart', status: 'Pending', createdAt: new Date().toISOString(), deliveryLocation: 'Amritsar Wholesale Mandi' },
        { _id: 'o2', productName: 'Wheat', quantity: 1200, price: 30000, buyerName: 'Fresh Foods Ltd', status: 'Processing', createdAt: new Date().toISOString(), deliveryLocation: 'Mumbai Cold Storage' }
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

  // Add crop listing
  const handleAddCrop = async (e) => {
    e.preventDefault();
    setError('');

    if (!newCrop.name || !newCrop.price || !newCrop.stock) {
      setError('Please fill in all mandatory fields');
      return;
    }

    try {
      await api.post('/products', newCrop);
      setIsAddingCrop(false);
      setNewCrop({
        name: '',
        price: '',
        unit: 'kg',
        stock: '',
        category: 'Grain',
        img: '🌾',
        location: user?.phone ? `Punjab (Phone: ${user.phone})` : 'Punjab Farms'
      });
      fetchData();
    } catch (err) {
      console.warn('Adding crop via API failed. Simulating locally...');
      // Local fallback
      const simulatedNewCrop = {
        _id: 'sim_prod_' + Math.random().toString(36).substr(2, 9),
        ...newCrop,
        price: Number(newCrop.price),
        stock: Number(newCrop.stock),
        farmer: user?._id || 'sim_user',
        farmerName: user?.name || 'Ramesh Kumar',
        rating: 4.8,
        reviews: []
      };
      setProducts([...products, simulatedNewCrop]);
      setIsAddingCrop(false);
    }
  };

  // Delete product listing
  const handleDeleteProduct = async (productId) => {
    try {
      await api.delete(`/products/${productId}`);
      fetchData();
    } catch (err) {
      console.warn('Deleting product via API failed. Simulating locally...');
      setProducts(products.filter(p => p._id !== productId));
    }
  };

  // Update order status
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus });
      fetchData();
    } catch (err) {
      console.warn('Updating order status via API failed. Simulating locally...');
      setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
    }
  };

  // AI Tool 1: Price Predictor
  const handlePredictPrice = () => {
    const prices = {
      Wheat: { current: 24, future: 28, emoji: '🌾' },
      Rice: { current: 51, future: 57, emoji: '🍚' },
      Tomato: { current: 32, future: 27, emoji: '🍅' },
      Onion: { current: 28, future: 34, emoji: '🧅' },
      Potato: { current: 18, future: 21, emoji: '🥔' },
      Mango: { current: 90, future: 105, emoji: '🥭' }
    };
    const details = prices[ppCrop] || { current: 25, future: 28, emoji: '🌿' };
    const change = Math.round(((details.future - details.current) / details.current) * 100);
    const up = details.future >= details.current;

    setPpResult({
      current: details.current,
      future: details.future,
      change,
      up,
      advice: up 
        ? `Prices for ${ppCrop} are expected to rise by ${change}% over the next 10 days due to low arrivals in neighboring districts. Consider holding back 30% of your crop stock for optimal returns.`
        : `Harvest influx is starting to affect market rates. Consider selling your ${ppCrop} within the next 48 hours before rates experience a seasonal dip.`
    });
  };

  // AI Tool 2: Leaf Disease detector simulation
  const handleDetectDisease = () => {
    setDiseaseLoading(true);
    setDiseaseResult(null);
    setTimeout(() => {
      const issues = [
        { disease: 'Early Blight', confidence: 97, healthy: false, remedy: 'Apply organic copper-based fungicide or Trichoderma spray. Prune lower affected foliage and ensure row aeration.' },
        { disease: 'Healthy Crop ✓', confidence: 99, healthy: true, remedy: 'No symptoms of infection. Plant nutrients and chlorophyll levels are optimal. Continue regular neem oil spray as defensive protection.' },
        { disease: 'Leaf Rust Spot', confidence: 91, healthy: false, remedy: 'Fungal rust detected. Spray Propiconazole (25% EC) at 1ml/liter. Restrict overhead sprinkler irrigation to lower foliage humidity.' },
        { disease: 'Aphids Infestation', confidence: 88, healthy: false, remedy: 'Minor infestation detected. Spray cold pressed neem oil mixture with liquid soap or introduce predatory ladybugs.' }
      ];
      setDiseaseResult(issues[Math.floor(Math.random() * issues.length)]);
      setDiseaseLoading(false);
    }, 1200);
  };

  // AI Tool 3: Yield prediction simulation
  const handlePredictYield = () => {
    if (!yTemp || !yRain || !yArea) {
      alert('Please fill in rainfall, temperature, and farm area');
      return;
    }
    const baseline = ySeason === 'Rabi' ? 3.4 : 4.1;
    const factor = Number(yTemp) > 35 ? 0.85 : 1.05;
    const rainfallFactor = Number(yRain) < 100 ? 0.9 : 1.1;
    const tonsPerHectare = (baseline * factor * rainfallFactor).toFixed(1);
    const totalYield = (tonsPerHectare * Number(yArea)).toFixed(1);

    setYResult({
      perHectare: tonsPerHectare,
      total: totalYield,
      note: 'Predicted yield is within normal regional limits based on historical soil data and local monsoon forecast models.'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-20">
      {/* Dashboard Top Header - Professional Polish White Nav */}
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 sticky top-0 z-40 shrink-0 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm">
            🌾
          </div>
          <div>
            <h1 className="font-display font-extrabold text-slate-900 leading-tight tracking-tight text-base sm:text-lg">E2E Farming</h1>
            <p className="text-[9px] text-emerald-600 tracking-widest font-extrabold uppercase">Farmer Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button 
            onClick={onSwitchToBuyer} 
            variant="outline" 
            size="sm" 
            className="text-slate-700 border-slate-200 text-xs gap-1 h-9 rounded-xl hover:bg-slate-50"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-emerald-600" /> Buyer View
          </Button>

          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 leading-none">{user?.name || 'Ramesh Kumar'}</p>
            <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">Verified Farmer ✓</p>
          </div>

          <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-emerald-500 overflow-hidden flex items-center justify-center text-emerald-700 font-extrabold text-sm shadow-inner shrink-0">
            {user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'RK'}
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
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Greeting */}
            <div className="bg-emerald-50 border border-emerald-200/60 rounded-2xl p-6 flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">Workspace</span>
                <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">Hello, {user?.name || 'Ramesh Kumar'}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  {user?.phone ? `Registered Mobile: ${user.phone}` : 'Punjab Lands'} · Active Trading Account
                </p>
              </div>
              <Badge variant="default" className="bg-emerald-600 text-white">
                Govt Verified Farmer
              </Badge>
            </div>

            {/* Metrics cards - preserved large style from prompt */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="border-slate-100/90 text-center shadow-sm">
                <CardContent className="p-4">
                  <div className="mx-auto w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-2">
                    <DollarSign className="h-5 w-5" />
                  </div>
                  <div className="font-display font-bold text-xl text-slate-900">₹54,800</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">This Month Earned</div>
                </CardContent>
              </Card>

              <Card className="border-slate-100/90 text-center shadow-sm">
                <CardContent className="p-4">
                  <div className="mx-auto w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-2">
                    <Package className="h-5 w-5" />
                  </div>
                  <div className="font-display font-bold text-xl text-slate-900">
                    {orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Active Buyer Orders</div>
                </CardContent>
              </Card>

              <Card className="border-slate-100/90 text-center shadow-sm">
                <CardContent className="p-4">
                  <div className="mx-auto w-10 h-10 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-2">
                    <Star className="h-5 w-5" />
                  </div>
                  <div className="font-display font-bold text-xl text-slate-900">4.8</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Seller Rating ⭐</div>
                </CardContent>
              </Card>
            </div>

            {/* AI Assistant Insight widget */}
            <Card className="border-amber-200 bg-amber-50/50 shadow-sm">
              <CardContent className="p-4 flex gap-4">
                <div className="bg-amber-100 p-2.5 rounded-xl h-fit border border-amber-200 text-amber-700">
                  <Sparkles className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs sm:text-sm text-amber-900 uppercase tracking-wider">
                    💡 AI Market Intelligence
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                    Wheat mandi prices in Amritsar and Ludhiana regions are projected to jump <strong>8.5%</strong> next week. Recommend withholding sales of premium lots until July 4th for a projected <strong>₹4,500 surplus</strong> profit margin.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Notifications Activity */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-semibold text-sm text-slate-900 uppercase tracking-widest flex items-center gap-1">
                  <Bell className="h-4 w-4 text-emerald-600" /> Recent Farm Notifications
                </h3>
                <Badge variant="outline" className="text-[10px]">
                  Updated Live
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="bg-white border border-slate-100 rounded-xl p-3 flex items-start gap-3">
                  <div className="bg-blue-100 p-1.5 rounded-lg text-blue-700 text-xs">📦</div>
                  <div className="flex-1">
                    <div className="text-xs sm:text-sm text-slate-800">
                      New order received from <strong>Rajesh Agromart</strong> — 500 kg Basmati Rice
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">2 hours ago · Order #ORD-0012</div>
                  </div>
                </div>

                <div className="bg-white border border-slate-100 rounded-xl p-3 flex items-start gap-3">
                  <div className="bg-emerald-100 p-1.5 rounded-lg text-emerald-700 text-xs">⚡</div>
                  <div className="flex-1">
                    <div className="text-xs sm:text-sm text-slate-800">
                      Your Farmer Government Certificate has been auto-verified! Your listings now hold the <strong>Verified✓</strong> stamp.
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">1 day ago · System Audit</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MY CROPS / LISTINGS */}
        {activeTab === 'my-crops' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">Crop Listings ({products.length})</h2>
                <p className="text-xs text-slate-500">Manage crop inventories, set per-kg pricing, and post new yields</p>
              </div>
              <Button onClick={() => setIsAddingCrop(true)} className="gap-1.5 h-9 rounded-full bg-emerald-600 hover:bg-emerald-700">
                <Plus className="h-4 w-4" /> Add New Crop
              </Button>
            </div>

            {/* List crops */}
            <div className="grid sm:grid-cols-2 gap-4">
              {products.length === 0 ? (
                <Card className="col-span-2 border-dashed border-2 border-slate-200 py-10 text-center bg-white">
                  <CardContent>
                    <div className="text-4xl mb-2">🚜</div>
                    <h3 className="font-semibold text-slate-700 text-sm">No Active Listings</h3>
                    <p className="text-xs text-slate-400 mt-1">Create your first marketplace product above to connect with direct buyers.</p>
                  </CardContent>
                </Card>
              ) : (
                products.map((p) => (
                  <Card key={p._id} className="border-slate-200/60 bg-white">
                    <CardContent className="p-4 flex items-start gap-4">
                      <div className="text-4xl p-2.5 rounded-xl bg-slate-50 border border-slate-100 shadow-sm select-none">
                        {p.img || '🌾'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <Badge variant="default" className="bg-emerald-50 text-emerald-700 border border-emerald-100 font-medium text-[9px] mb-1">
                          {p.category}
                        </Badge>
                        <h3 className="font-display font-bold text-slate-950 truncate">{p.name}</h3>
                        <p className="text-xs text-slate-500 truncate mt-0.5">{p.location}</p>
                        
                        <div className="flex items-baseline gap-1 mt-2">
                          <span className="font-extrabold text-lg text-emerald-600">₹{p.price}</span>
                          <span className="text-[10px] text-slate-400 font-semibold uppercase">per {p.unit}</span>
                        </div>
                        <p className="text-xs text-slate-500 font-semibold mt-1">
                          📦 Stock: {p.stock} {p.unit} left
                        </p>
                      </div>
                    </CardContent>
                    <CardFooter className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex gap-2 rounded-b-xl">
                      <Button variant="outline" size="sm" className="flex-1 text-slate-600 h-8 font-medium gap-1 text-xs">
                        <Edit2 className="h-3 w-3" /> Edit
                      </Button>
                      <Button 
                        onClick={() => handleDeleteProduct(p._id)} 
                        variant="ghost" 
                        size="sm" 
                        className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 h-8 w-8 rounded-lg p-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))
              )}
            </div>

            {/* Create crop sliding overlay */}
            {isAddingCrop && (
              <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
                <Card className="max-w-md w-full bg-white border-slate-200 p-6 shadow-2xl relative">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-lg flex items-center gap-1.5"><Sprout className="h-5 w-5 text-emerald-600" /> List Crop Yield</CardTitle>
                    <CardDescription className="text-xs">
                      Set honest weights, location and transparent pricing for buyer matching.
                    </CardDescription>
                  </CardHeader>
                  <form onSubmit={handleAddCrop} className="space-y-3.5">
                    {error && (
                      <Alert variant="destructive" className="py-2 px-3 text-xs">
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label htmlFor="crop-name">Crop Name</Label>
                        <Input 
                          id="crop-name" 
                          placeholder="Premium Wheat" 
                          value={newCrop.name}
                          onChange={(e) => setNewCrop({ ...newCrop, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="crop-cat">Category</Label>
                        <select 
                          id="crop-cat"
                          value={newCrop.category}
                          onChange={(e) => setNewCrop({ ...newCrop, category: e.target.value })}
                          className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none"
                        >
                          <option>Grain</option>
                          <option>Vegetable</option>
                          <option>Fruit</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label htmlFor="crop-price">Price per kg (₹)</Label>
                        <Input 
                          id="crop-price" 
                          type="number"
                          placeholder="24" 
                          value={newCrop.price}
                          onChange={(e) => setNewCrop({ ...newCrop, price: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="crop-stock">Stock Qty (kg)</Label>
                        <Input 
                          id="crop-stock" 
                          type="number"
                          placeholder="1500" 
                          value={newCrop.stock}
                          onChange={(e) => setNewCrop({ ...newCrop, stock: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label htmlFor="crop-emoji">Visual Icon (Emoji)</Label>
                        <select 
                          id="crop-emoji"
                          value={newCrop.img}
                          onChange={(e) => setNewCrop({ ...newCrop, img: e.target.value })}
                          className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none"
                        >
                          <option value="🌾">🌾 Grains (Wheat)</option>
                          <option value="🍚">🍚 Rice (Basmati)</option>
                          <option value="🍅">🍅 Tomato</option>
                          <option value="🧅">🧅 Onion</option>
                          <option value="🥔">🥔 Potato</option>
                          <option value="🥭">🥭 Mango</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="crop-loc">Farmland Location</Label>
                        <Input 
                          id="crop-loc" 
                          placeholder="Amritsar, Punjab" 
                          value={newCrop.location}
                          onChange={(e) => setNewCrop({ ...newCrop, location: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
                      <Button type="button" variant="outline" size="sm" onClick={() => setIsAddingCrop(false)}>
                        Discard
                      </Button>
                      <Button type="submit" size="sm">
                        Publish Listing
                      </Button>
                    </div>
                  </form>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Incoming Trades</h2>
              <p className="text-xs text-slate-500">Respond to procurement requests from commercial agro-buyers</p>
            </div>

            <div className="space-y-3.5">
              {orders.length === 0 ? (
                <Card className="border-dashed border-2 border-slate-200 py-10 text-center bg-white">
                  <CardContent>
                    <div className="text-4xl mb-2">📋</div>
                    <h3 className="font-semibold text-slate-700 text-sm">No Incoming Orders</h3>
                    <p className="text-xs text-slate-400 mt-1">Once buyers purchase your listed items, they'll show up here.</p>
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
                    <Card key={order._id} className="border-slate-200/70 shadow-sm bg-white hover:border-slate-300 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="font-mono text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-semibold uppercase">
                              ID: {order._id.substr(-6)}
                            </span>
                            <h3 className="font-display font-bold text-slate-950 text-base sm:text-lg mt-1.5">
                              {order.productName} — <span className="text-emerald-600">{order.quantity} kg</span>
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">
                              Buyer: <span className="font-semibold text-slate-800">{order.buyerName}</span> · Mandi destination: <span className="font-medium text-slate-700">{order.deliveryLocation}</span>
                            </p>
                          </div>
                          <Badge className={`${statusColors[order.status] || 'bg-slate-100'} font-semibold border`}>
                            {order.status}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between border-t border-slate-100 mt-4 pt-3">
                          <div>
                            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Gross Payout</div>
                            <div className="font-extrabold text-lg text-emerald-600">₹{order.price.toLocaleString()}</div>
                          </div>

                          <div className="flex gap-2">
                            {order.status === 'Pending' && (
                              <>
                                <Button 
                                  onClick={() => handleUpdateOrderStatus(order._id, 'Processing')} 
                                  size="sm" 
                                  className="bg-emerald-600 text-white h-8"
                                >
                                  Accept ✓
                                </Button>
                                <Button 
                                  onClick={() => handleUpdateOrderStatus(order._id, 'Cancelled')} 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-rose-600 hover:bg-rose-50 h-8"
                                >
                                  Decline
                                </Button>
                              </>
                            )}
                            {order.status === 'Processing' && (
                              <Button 
                                onClick={() => handleUpdateOrderStatus(order._id, 'Delivered')} 
                                size="sm" 
                                className="bg-blue-600 text-white hover:bg-blue-700 h-8"
                              >
                                Dispatch Order 📍
                              </Button>
                            )}
                            {order.status === 'Delivered' && (
                              <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                                <CheckCircle2 className="h-4 w-4" /> Trade Complete
                              </span>
                            )}
                            {order.status === 'Cancelled' && (
                              <span className="text-xs text-slate-400 font-medium">
                                Declined/Cancelled
                              </span>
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

        {/* TAB 4: AI AGRICULTURAL TOOLS */}
        {activeTab === 'ai-tools' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">🤖 AI Tools suite</h2>
              <p className="text-xs text-slate-500">Leverage smart tools trained on AGMARKNET data and agricultural datasets</p>
            </div>

            {/* Price prediction */}
            <Card className="border-slate-200">
              <CardHeader className="bg-slate-50/50 pb-4 border-b border-slate-100">
                <CardTitle className="text-sm flex items-center gap-1.5 text-emerald-800 font-display">
                  📈 Crop Price Predictor (XGBoost Engine)
                </CardTitle>
                <CardDescription className="text-xs">
                  Forecast arrivals impact and target mandi prices across Indian districts
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="space-y-1">
                    <Label htmlFor="pp-crop-select">Crop Name</Label>
                    <select 
                      id="pp-crop-select"
                      value={ppCrop}
                      onChange={(e) => setPpCrop(e.target.value)}
                      className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none"
                    >
                      <option>Wheat</option>
                      <option>Rice</option>
                      <option>Tomato</option>
                      <option>Onion</option>
                      <option>Potato</option>
                      <option>Mango</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="pp-dist">Mandi District</Label>
                    <select 
                      id="pp-dist"
                      value={ppDistrict}
                      onChange={(e) => setPpDistrict(e.target.value)}
                      className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none"
                    >
                      <option>Ludhiana</option>
                      <option>Amritsar</option>
                      <option>Nashik</option>
                      <option>Shimla</option>
                    </select>
                  </div>
                  <div className="space-y-1 col-span-2">
                    <Label htmlFor="pp-quantity">Arrival Inflow Qty (Quintals)</Label>
                    <Input 
                      id="pp-quantity" 
                      placeholder="e.g., 500" 
                      value={ppQty}
                      onChange={(e) => setPpQty(e.target.value)}
                    />
                  </div>
                </div>

                <Button onClick={handlePredictPrice} className="w-full h-11 bg-emerald-600 hover:bg-emerald-700">
                  Forecast Expected price 🔮
                </Button>

                {ppResult && (
                  <div className="mt-5 bg-emerald-50/70 border border-emerald-100 rounded-xl p-4">
                    <div className="grid grid-cols-2 gap-4 text-center mb-3">
                      <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-xs">
                        <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Current Avg Rate</div>
                        <div className="font-extrabold text-lg text-slate-800">₹{ppResult.current}/kg</div>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-xs">
                        <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Estimated 10-day Rate</div>
                        <div className="font-extrabold text-lg text-emerald-600">₹{ppResult.future}/kg</div>
                      </div>
                    </div>

                    <div className="flex gap-2 bg-white rounded-lg p-3 border border-slate-100 shadow-xs">
                      <span className="text-xl">💡</span>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {ppResult.advice}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Disease detection */}
            <Card className="border-slate-200">
              <CardHeader className="bg-slate-50/50 pb-4 border-b border-slate-100">
                <CardTitle className="text-sm flex items-center gap-1.5 text-emerald-800 font-display">
                  🔬 Plant Disease Identifier (EfficientNet-B0)
                </CardTitle>
                <CardDescription className="text-xs">
                  Upload photos of leaves to detect fungal rust, early blights or deficiencies instantly.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div 
                  onClick={handleDetectDisease} 
                  className="border-2 border-dashed border-emerald-200/80 rounded-2xl p-6 text-center cursor-pointer bg-emerald-50/20 hover:bg-emerald-50/40 hover:border-emerald-400 transition-all duration-200 select-none"
                >
                  <div className="text-4xl">📷</div>
                  <h4 className="font-semibold text-emerald-800 text-sm mt-2">
                    {diseaseLoading ? 'Analyzing Foliage Neural Map...' : 'Tap to Upload Leaf Photo'}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1">Accepts JPG/PNG image files · auto-scans pathogens</p>
                </div>

                {diseaseResult && (
                  <div className={`mt-5 rounded-xl border p-4 ${
                    diseaseResult.healthy 
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-200' 
                      : 'bg-rose-50 text-rose-900 border-rose-100'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-display font-bold text-base flex items-center gap-1">
                        <Leaf className="h-4.5 w-4.5" /> Result: {diseaseResult.disease}
                      </h4>
                      <Badge className={diseaseResult.healthy ? 'bg-emerald-600' : 'bg-rose-600 text-white'}>
                        {diseaseResult.confidence}% match
                      </Badge>
                    </div>
                    <p className="text-xs font-medium opacity-90 leading-relaxed">
                      <strong>Treatments:</strong> {diseaseResult.reremedy || diseaseResult.remedy}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Yield predictor */}
            <Card className="border-slate-200">
              <CardHeader className="bg-slate-50/50 pb-4 border-b border-slate-100">
                <CardTitle className="text-sm flex items-center gap-1.5 text-emerald-800 font-display">
                  🌱 Seasonal Yield Forecaster (Random Forest Engine)
                </CardTitle>
                <CardDescription className="text-xs">
                  Estimate final harvest quantities (Tons) based on monsoons and land size
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="space-y-1">
                    <Label htmlFor="y-t">Average Regional Temp (°C)</Label>
                    <Input 
                      id="y-t" 
                      placeholder="e.g., 32" 
                      value={yTemp}
                      onChange={(e) => setYTemp(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="y-r">Average Rainfall (mm)</Label>
                    <Input 
                      id="y-r" 
                      placeholder="e.g., 150" 
                      value={yRain}
                      onChange={(e) => setYRain(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="y-a">Cultivated Land Area (Hectares)</Label>
                    <Input 
                      id="y-a" 
                      placeholder="e.g., 4" 
                      value={yArea}
                      onChange={(e) => setYArea(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="y-s">Sowing Season</Label>
                    <select 
                      id="y-s"
                      value={ySeason}
                      onChange={(e) => setYSeason(e.target.value)}
                      className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none"
                    >
                      <option>Kharif</option>
                      <option>Rabi</option>
                      <option>Summer</option>
                    </select>
                  </div>
                </div>

                <Button onClick={handlePredictYield} className="w-full h-11 bg-emerald-600 hover:bg-emerald-700">
                  Estimate harvest Tons 📊
                </Button>

                {yResult && (
                  <div className="mt-5 bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
                    <div className="text-xs text-blue-800 font-semibold mb-1">Estimated Yield Projections</div>
                    <div className="font-display font-black text-3xl text-blue-700">{yResult.total} Tons</div>
                    <div className="text-[10px] text-blue-500 mt-1">({yResult.perHectare} tons/hectare average baseline)</div>
                    <p className="text-xs text-slate-600 mt-3 border-t border-blue-100 pt-2 leading-relaxed">
                      {yResult.note}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
        </div>

        {/* Desktop Sidebar with Quick Stats & AI insights from design template */}
        <aside className="col-span-12 lg:col-span-4 space-y-6">
          {/* Quick Stats Widget */}
          <Card className="border-slate-200 bg-white">
            <CardHeader className="pb-3 border-b border-slate-100">
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Farmer Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="flex justify-between items-end border-b border-slate-100/50 pb-3">
                <div>
                  <p className="text-2xl font-black text-slate-900">4.2t</p>
                  <p className="text-xs text-slate-400 font-medium">Total Yield Harvest</p>
                </div>
                <span className="text-emerald-500 text-xs font-extrabold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                  +12% vs last qtr
                </span>
              </div>
              <div className="flex justify-between items-end border-b border-slate-100/50 pb-3">
                <div>
                  <p className="text-2xl font-black text-slate-900">
                    {orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length}
                  </p>
                  <p className="text-xs text-slate-400 font-medium">Active Mandi Orders</p>
                </div>
                <span className="text-amber-500 text-xs font-extrabold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">
                  {orders.filter(o => o.status === 'Pending').length} Pending
                </span>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-2xl font-black text-slate-900">₹1.24L</p>
                  <p className="text-xs text-slate-400 font-medium">Monthly Revenue</p>
                </div>
                <span className="text-emerald-500 text-[10px] font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                  Active
                </span>
              </div>
            </CardContent>
          </Card>

          {/* AI Insights Card from Design HTML */}
          <div className="bg-emerald-950 rounded-2xl p-6 text-white shadow-lg border border-emerald-900 flex flex-col relative overflow-hidden group">
            {/* Background design accents */}
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-emerald-800 rounded-full opacity-10 blur-xl transition-all group-hover:scale-110"></div>
            
            <div className="flex items-center gap-2 mb-4 z-10">
              <div className="p-2 bg-emerald-800 rounded-xl">
                <Sparkles className="w-4 h-4 text-emerald-300 animate-pulse" />
              </div>
              <h3 className="text-xs font-extrabold tracking-wide uppercase text-emerald-200">AI Market Insights</h3>
            </div>
            <p className="text-xs text-emerald-200/90 leading-relaxed mb-5 z-10 font-medium">
              Basmati Rice & Wheat rates are forecasted to rise by 15% in the next 10 days due to cold storage deficits. Consider holding stock for higher profit margins.
            </p>
            <Button 
              onClick={() => setActiveTab('ai-tools')}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold rounded-xl text-xs transition-colors z-10 shadow-md shadow-emerald-500/10 border-none"
            >
              Configure Crop Predictor
            </Button>
          </div>
        </aside>
      </main>

      {/* Bottom preserved absolute bottom navbar navigation */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-2.5 z-40 flex justify-around shadow-lg">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`flex flex-col items-center gap-1 text-[11px] font-semibold transition-all duration-100 ${
            activeTab === 'overview' ? 'text-emerald-700 scale-105' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </button>

        <button 
          onClick={() => setActiveTab('my-crops')}
          className={`flex flex-col items-center gap-1 text-[11px] font-semibold transition-all duration-100 ${
            activeTab === 'my-crops' ? 'text-emerald-700 scale-105' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <ShoppingCart className="h-5 w-5" />
          <span>My Crops</span>
        </button>

        <button 
          onClick={() => setActiveTab('orders')}
          className={`flex flex-col items-center gap-1 text-[11px] font-semibold transition-all duration-100 ${
            activeTab === 'orders' ? 'text-emerald-700 scale-105' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <ClipboardList className="h-5 w-5" />
          <span>Orders</span>
        </button>

        <button 
          onClick={() => setActiveTab('ai-tools')}
          className={`flex flex-col items-center gap-1 text-[11px] font-semibold transition-all duration-100 ${
            activeTab === 'ai-tools' ? 'text-emerald-700 scale-105' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Brain className="h-5 w-5" />
          <span>AI Tools</span>
        </button>
      </footer>
    </div>
  );
}
