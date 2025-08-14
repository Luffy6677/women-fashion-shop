import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Package, 
  MapPin, 
  Heart, 
  Settings, 
  LogOut, 
  ChevronRight,
  Star,
  Clock,
  Truck,
  CheckCircle
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';

type TabType = 'profile' | 'orders' | 'addresses' | 'favorites';

interface Order {
  id: string;
  orderNumber: string;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  items: {
    id: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
    selectedSize: string;
    selectedColor: string;
  }[];
  totalAmount: number;
  createdAt: string;
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
  };
}

export default function UserCenter() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useStore();
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  
  // 模拟订单数据
  const [orders] = useState<Order[]>([
    {
      id: '1',
      orderNumber: '202312150001',
      status: 'delivered',
      items: [
        {
          id: '1',
          name: '简约白色衬衫',
          image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20white%20shirt%20fashion%20photography%20clean%20background&image_size=square',
          price: 299,
          quantity: 1,
          selectedSize: 'M',
          selectedColor: '白色'
        }
      ],
      totalAmount: 299,
      createdAt: '2023-12-15',
      shippingAddress: {
        name: '张三',
        phone: '138****8888',
        address: '北京市朝阳区三里屯街道工体北路8号院'
      }
    },
    {
      id: '2',
      orderNumber: '202312140001',
      status: 'shipped',
      items: [
        {
          id: '2',
          name: '经典黑色外套',
          image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=classic%20black%20coat%20fashion%20photography%20elegant&image_size=square',
          price: 599,
          quantity: 1,
          selectedSize: 'L',
          selectedColor: '黑色'
        }
      ],
      totalAmount: 599,
      createdAt: '2023-12-14',
      shippingAddress: {
        name: '张三',
        phone: '138****8888',
        address: '北京市朝阳区三里屯街道工体北路8号院'
      }
    }
  ]);
  
  // 模拟地址数据
  const [addresses] = useState([
    {
      id: '1',
      name: '张三',
      phone: '138****8888',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '三里屯街道工体北路8号院',
      isDefault: true
    },
    {
      id: '2',
      name: '李四',
      phone: '139****9999',
      province: '上海市',
      city: '上海市',
      district: '黄浦区',
      detail: '南京东路步行街100号',
      isDefault: false
    }
  ]);
  
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, navigate]);
  
  const handleLogout = () => {
    logout();
    toast.success('已退出登录');
    navigate('/');
  };
  
  const getOrderStatusInfo = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return { text: '待付款', color: 'text-orange-600', icon: Clock };
      case 'paid':
        return { text: '已付款', color: 'text-blue-600', icon: CheckCircle };
      case 'shipped':
        return { text: '已发货', color: 'text-purple-600', icon: Truck };
      case 'delivered':
        return { text: '已送达', color: 'text-green-600', icon: CheckCircle };
      case 'cancelled':
        return { text: '已取消', color: 'text-red-600', icon: Clock };
      default:
        return { text: '未知', color: 'text-gray-600', icon: Clock };
    }
  };
  
  const menuItems = [
    { id: 'profile', label: '个人信息', icon: User },
    { id: 'orders', label: '我的订单', icon: Package },
    { id: 'addresses', label: '收货地址', icon: MapPin },
    { id: 'favorites', label: '我的收藏', icon: Heart }
  ];
  
  if (!user) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-500">加载中...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 sticky top-8">
              {/* User Info */}
              <div className="text-center mb-6 pb-6 border-b border-gray-200">
                <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="h-10 w-10 text-gray-600" />
                </div>
                <h2 className="font-semibold text-gray-900">{user.name}</h2>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
              
              {/* Menu */}
              <nav className="space-y-2">
                {menuItems.map(item => {
                  const IconComponent = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id as TabType)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeTab === item.id
                          ? 'bg-black text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
                
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  <span>退出登录</span>
                </button>
              </nav>
            </div>
          </div>
          
          {/* Content */}
          <div className="lg:col-span-3">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">个人信息</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        姓名
                      </label>
                      <input
                        type="text"
                        value={user.name}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        邮箱
                      </label>
                      <input
                        type="email"
                        value={user.email}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        手机号
                      </label>
                      <input
                        type="tel"
                        value={user.phone || '未绑定'}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        注册时间
                      </label>
                      <input
                        type="text"
                        value={user.createdAt || '2023-12-01'}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <Button>编辑信息</Button>
                    <Button variant="outline">修改密码</Button>
                  </div>
                </div>
              </div>
            )}
            
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">我的订单</h2>
                  
                  {orders.length > 0 ? (
                    <div className="space-y-4">
                      {orders.map(order => {
                        const statusInfo = getOrderStatusInfo(order.status);
                        const StatusIcon = statusInfo.icon;
                        
                        return (
                          <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                            {/* Order Header */}
                            <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                              <div>
                                <p className="font-medium text-gray-900">订单号: {order.orderNumber}</p>
                                <p className="text-sm text-gray-600">{order.createdAt}</p>
                              </div>
                              <div className={`flex items-center gap-2 ${statusInfo.color}`}>
                                <StatusIcon className="h-4 w-4" />
                                <span className="font-medium">{statusInfo.text}</span>
                              </div>
                            </div>
                            
                            {/* Order Items */}
                            <div className="space-y-3 mb-4">
                              {order.items.map(item => (
                                <div key={item.id} className="flex items-center gap-4">
                                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h3 className="font-medium text-gray-900 truncate">{item.name}</h3>
                                    <div className="text-sm text-gray-600">
                                      <span>{item.selectedColor} / {item.selectedSize}</span>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <p className="font-medium text-gray-900">¥{item.price}</p>
                                    <p className="text-sm text-gray-600">x{item.quantity}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                            
                            {/* Order Footer */}
                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                              <div className="text-sm text-gray-600">
                                收货人: {order.shippingAddress.name} {order.shippingAddress.phone}
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="font-bold text-gray-900">
                                  合计: ¥{order.totalAmount}
                                </span>
                                <div className="flex gap-2">
                                  {order.status === 'pending' && (
                                    <Button size="sm">去付款</Button>
                                  )}
                                  {order.status === 'delivered' && (
                                    <Button size="sm" variant="outline">评价</Button>
                                  )}
                                  <Button size="sm" variant="outline">查看详情</Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">暂无订单</p>
                      <Button onClick={() => navigate('/products')}>去购物</Button>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="bg-white rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">收货地址</h2>
                  <Button>新增地址</Button>
                </div>
                
                <div className="space-y-4">
                  {addresses.map(address => (
                    <div key={address.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-medium text-gray-900">{address.name}</span>
                            <span className="text-gray-600">{address.phone}</span>
                            {address.isDefault && (
                              <span className="bg-black text-white text-xs px-2 py-1 rounded">默认</span>
                            )}
                          </div>
                          <p className="text-gray-700">
                            {address.province} {address.city} {address.district} {address.detail}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">编辑</Button>
                          <Button size="sm" variant="outline">删除</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Favorites Tab */}
            {activeTab === 'favorites' && (
              <div className="bg-white rounded-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">我的收藏</h2>
                
                <div className="text-center py-12">
                  <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">暂无收藏商品</p>
                  <Button onClick={() => navigate('/products')}>去逛逛</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}