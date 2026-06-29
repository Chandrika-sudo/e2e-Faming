import { create } from 'zustand';

const getInitialUser = () => {
  try {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  } catch (error) {
    console.error('Failed to parse user from localStorage', error);
    return null;
  }
};

const getInitialToken = () => {
  return localStorage.getItem('accessToken') || null;
};

const getInitialRefreshToken = () => {
  return localStorage.getItem('refreshToken') || null;
};

export const useAppStore = create((set) => ({
  user: getInitialUser(),
  accessToken: getInitialToken(),
  refreshToken: getInitialRefreshToken(),
  cart: [],
  products: [],
  orders: [],
  currentRoleView: getInitialUser() ? getInitialUser().roles[0] : 'buyer', // 'buyer' or 'farmer'

  setAuth: (user, accessToken, refreshToken) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    set({ 
      user, 
      accessToken, 
      refreshToken,
      currentRoleView: user.roles.includes('farmer') ? 'farmer' : 'buyer' 
    });
  },

  updateUser: (updatedUser) => {
    localStorage.setItem('user', JSON.stringify(updatedUser));
    set({ user: updatedUser });
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    set({ 
      user: null, 
      accessToken: null, 
      refreshToken: null, 
      cart: [], 
      orders: [],
      currentRoleView: 'buyer'
    });
  },

  setRoleView: (role) => {
    set({ currentRoleView: role });
  },

  // Cart Management
  addToCart: (product, qty = 1) => {
    set((state) => {
      const existing = state.cart.find((item) => item.product._id === product._id);
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.product._id === product._id
              ? { ...item, quantity: item.quantity + qty }
              : item
          ),
        };
      }
      return { cart: [...state.cart, { product, quantity: qty }] };
    });
  },

  updateCartQuantity: (productId, qty) => {
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product._id === productId ? { ...item, quantity: qty } : item
      ).filter((item) => item.quantity > 0),
    }));
  },

  removeFromCart: (productId) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.product._id !== productId),
    }));
  },

  clearCart: () => set({ cart: [] }),

  // Marketplace Products
  setProducts: (products) => set({ products }),

  // Orders Management
  setOrders: (orders) => set({ orders }),
}));
