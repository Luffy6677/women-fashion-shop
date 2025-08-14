import { create } from 'zustand';

// 商品接口
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  sizes: string[];
  colors: string[];
  description: string;
  material: string;
  careInstructions: string;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isHot?: boolean;
  salesCount?: number;
}

// 购物车商品接口
export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

// 用户接口
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  addresses: Address[];
  phone?: string;
  createdAt?: string;
}

// 地址接口
export interface Address {
  id: string;
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
  isDefault: boolean;
}

// 订单接口
export interface Order {
  id: string;
  items: {
    productId: string;
    quantity: number;
    price: number;
    selectedSize: string;
    selectedColor: string;
  }[];
  shippingAddress: any;
  paymentMethod: string;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: number;
  createdAt: string;
}

interface StoreState {
  // 用户状态
  user: User | null;
  isAuthenticated: boolean;
  
  // 商品状态
  products: Product[];
  categories: string[];
  
  // 购物车状态
  cart: CartItem[];
  
  // 筛选和排序状态
  filters: {
    category: string;
    priceRange: [number, number];
    sizes: string[];
    colors: string[];
  };
  sortBy: 'default' | 'price-asc' | 'price-desc' | 'sales' | 'rating' | 'newest';
  
  // 订单状态
  orders: Order[];
  
  // Actions
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: { name: string; email: string; phone: string; password: string }) => Promise<boolean>;
  logout: () => void;
  
  // 购物车操作
  addToCart: (product: Product, size: string, color: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItemQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  
  // 商品操作
  setProducts: (products: Product[]) => void;
  getProductById: (id: string) => Product | undefined;
  
  // 筛选和排序
  setFilters: (filters: Partial<StoreState['filters']>) => void;
  setSortBy: (sortBy: StoreState['sortBy']) => void;
  
  // 订单操作
  createOrder: (orderData: {
    items: { productId: string; quantity: number; price: number; selectedSize: string; selectedColor: string }[];
    shippingAddress: any;
    paymentMethod: string;
    totalAmount: number;
  }) => Promise<Order | null>;
  addOrder: (order: Order) => void;
}

export const useStore = create<StoreState>((set, get) => ({
  // 初始状态
  user: null,
  isAuthenticated: false,
  products: [],
  categories: ['连衣裙', '上衣', '下装', '外套', '配饰'],
  cart: [],
  filters: {
    category: '',
    priceRange: [0, 1000],
    sizes: [],
    colors: []
  },
  sortBy: 'default',
  orders: [],
  
  // 用户操作
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  login: async (email, password) => {
    // 模拟登录API调用
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email && password) {
      const user: User = {
        id: '1',
        email,
        name: email.split('@')[0],
        addresses: [],
        phone: '138****8888',
        createdAt: '2023-12-01'
      };
      set({ user, isAuthenticated: true });
      return true;
    }
    return false;
  },
  
  register: async (userData) => {
    // 模拟注册API调用
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (userData.name && userData.email && userData.password) {
      const user: User = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        createdAt: new Date().toISOString().split('T')[0],
        addresses: []
      };
      set({ user, isAuthenticated: true });
      return true;
    }
    return false;
  },
  
  logout: () => set({ user: null, isAuthenticated: false, cart: [] }),
  
  // 购物车操作
  addToCart: (product, size, color, quantity) => {
    const { cart } = get();
    const existingItemIndex = cart.findIndex(
      item => item.productId === product.id && 
              item.selectedSize === size && 
              item.selectedColor === color
    );
    
    if (existingItemIndex >= 0) {
      // Update existing item quantity
      const updatedCart = [...cart];
      updatedCart[existingItemIndex].quantity += quantity;
      set({ cart: updatedCart });
    } else {
      // Add new item
      const newItem: CartItem = {
        id: `${product.id}-${size}-${color}-${Date.now()}`,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        selectedSize: size,
        selectedColor: color,
        quantity
      };
      set({ cart: [...cart, newItem] });
    }
  },
  
  removeFromCart: (itemId) => {
    const { cart } = get();
    set({ cart: cart.filter(item => item.id !== itemId) });
  },
  
  updateCartItemQuantity: (itemId, quantity) => {
    const { cart } = get();
    if (quantity <= 0) {
      set({ cart: cart.filter(item => item.id !== itemId) });
    } else {
      set({
        cart: cart.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        )
      });
    }
  },
  
  clearCart: () => set({ cart: [] }),
  
  // 商品操作
  setProducts: (products) => set({ products }),
  
  getProductById: (id) => {
    const { products } = get();
    return products.find(product => product.id === id);
  },
  
  // 筛选和排序
  setFilters: (newFilters) => {
    const { filters } = get();
    set({ filters: { ...filters, ...newFilters } });
  },
  
  setSortBy: (sortBy) => set({ sortBy }),
  
  // 订单操作
  createOrder: async (orderData) => {
    try {
      // Mock API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const order: Order = {
        id: `ORDER-${Date.now()}`,
        items: orderData.items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor
        })),
        shippingAddress: orderData.shippingAddress,
        paymentMethod: orderData.paymentMethod,
        status: 'pending',
        totalAmount: orderData.totalAmount,
        createdAt: new Date().toISOString()
      };
      
      const { orders } = get();
      set({ orders: [order, ...orders] });
      return order;
    } catch (error) {
      console.error('Failed to create order:', error);
      return null;
    }
  },
  
  addOrder: (order) => {
    const { orders } = get();
    set({ orders: [order, ...orders] });
  }
}));