import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Plus, CreditCard, Smartphone, Wallet } from 'lucide-react';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';

interface CheckoutItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  selectedSize: string;
  selectedColor: string;
}

interface CheckoutData {
  items: CheckoutItem[];
  totalPrice: number;
  totalQuantity: number;
}

interface Address {
  id: string;
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
  isDefault: boolean;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { user, isAuthenticated, createOrder, removeFromCart } = useStore();
  const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'alipay' | 'wechat' | 'card'>('alipay');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // 模拟地址数据
  const [addresses] = useState<Address[]>([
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
  
  const [newAddress, setNewAddress] = useState({
    name: '',
    phone: '',
    province: '',
    city: '',
    district: '',
    detail: ''
  });
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    
    // 从 sessionStorage 获取结算数据
    const data = sessionStorage.getItem('checkoutData');
    if (data) {
      const parsedData: CheckoutData = JSON.parse(data);
      setCheckoutData(parsedData);
    } else {
      navigate('/cart');
      return;
    }
    
    // 设置默认地址
    const defaultAddress = addresses.find(addr => addr.isDefault);
    if (defaultAddress) {
      setSelectedAddress(defaultAddress);
    }
  }, [isAuthenticated, navigate, addresses]);
  
  if (!checkoutData) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-500">加载中...</p>
        </div>
      </div>
    );
  }
  
  const shippingFee = checkoutData.totalPrice >= 99 ? 0 : 10;
  const finalTotal = checkoutData.totalPrice + shippingFee;
  
  const handleAddAddress = () => {
    if (!newAddress.name || !newAddress.phone || !newAddress.province || 
        !newAddress.city || !newAddress.district || !newAddress.detail) {
      toast.error('请填写完整的地址信息');
      return;
    }
    
    if (!/^1[3-9]\d{9}$/.test(newAddress.phone)) {
      toast.error('请输入正确的手机号');
      return;
    }
    
    // 模拟添加地址
    const address: Address = {
      id: Date.now().toString(),
      ...newAddress,
      isDefault: addresses.length === 0
    };
    
    setSelectedAddress(address);
    setShowAddressForm(false);
    setNewAddress({
      name: '',
      phone: '',
      province: '',
      city: '',
      district: '',
      detail: ''
    });
    toast.success('地址添加成功');
  };
  
  const handleSubmitOrder = async () => {
    if (!selectedAddress) {
      toast.error('请选择收货地址');
      return;
    }
    
    setLoading(true);
    
    try {
      // 创建订单
      const order = await createOrder({
        items: checkoutData.items.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor
        })),
        shippingAddress: selectedAddress,
        paymentMethod,
        totalAmount: finalTotal
      });
      
      if (order) {
        // 从购物车中移除已下单的商品
        checkoutData.items.forEach(item => {
          removeFromCart(item.id);
        });
        
        // 清除结算数据
        sessionStorage.removeItem('checkoutData');
        
        toast.success('订单提交成功');
        
        // 模拟支付流程
        setTimeout(() => {
          navigate('/user/orders');
        }, 1000);
      }
    } catch (error) {
      toast.error('订单提交失败，请重试');
    } finally {
      setLoading(false);
    }
  };
  
  const paymentMethods = [
    { id: 'alipay', name: '支付宝', icon: Wallet, color: 'text-blue-500' },
    { id: 'wechat', name: '微信支付', icon: Smartphone, color: 'text-green-500' },
    { id: 'card', name: '银行卡', icon: CreditCard, color: 'text-gray-600' }
  ];
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/cart')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">确认订单</h1>
        </div>
        
        <div className="space-y-6">
          {/* Shipping Address */}
          <div className="bg-white rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                收货地址
              </h2>
              <button
                onClick={() => setShowAddressForm(true)}
                className="text-black hover:text-gray-700 text-sm font-medium flex items-center gap-1"
              >
                <Plus className="h-4 w-4" />
                新增地址
              </button>
            </div>
            
            {/* Address List */}
            <div className="space-y-3">
              {addresses.map(address => (
                <div
                  key={address.id}
                  onClick={() => setSelectedAddress(address)}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedAddress?.id === address.id
                      ? 'border-black bg-gray-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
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
                    <div className={`w-4 h-4 rounded-full border-2 transition-all ${
                      selectedAddress?.id === address.id
                        ? 'border-black bg-black'
                        : 'border-gray-300'
                    }`}>
                      {selectedAddress?.id === address.id && (
                        <div className="w-full h-full rounded-full bg-white scale-50" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Add Address Form */}
            {showAddressForm && (
              <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
                <h3 className="font-medium text-gray-900 mb-4">新增收货地址</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="收货人"
                    value={newAddress.name}
                    onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                    placeholder="请输入收货人姓名"
                  />
                  <Input
                    label="手机号"
                    value={newAddress.phone}
                    onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                    placeholder="请输入手机号"
                  />
                  <Input
                    label="省份"
                    value={newAddress.province}
                    onChange={(e) => setNewAddress({ ...newAddress, province: e.target.value })}
                    placeholder="请输入省份"
                  />
                  <Input
                    label="城市"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    placeholder="请输入城市"
                  />
                  <Input
                    label="区县"
                    value={newAddress.district}
                    onChange={(e) => setNewAddress({ ...newAddress, district: e.target.value })}
                    placeholder="请输入区县"
                  />
                  <Input
                    label="详细地址"
                    value={newAddress.detail}
                    onChange={(e) => setNewAddress({ ...newAddress, detail: e.target.value })}
                    placeholder="请输入详细地址"
                  />
                </div>
                <div className="flex gap-3 mt-4">
                  <Button onClick={handleAddAddress}>保存地址</Button>
                  <Button variant="outline" onClick={() => setShowAddressForm(false)}>取消</Button>
                </div>
              </div>
            )}
          </div>
          
          {/* Order Items */}
          <div className="bg-white rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">商品清单</h2>
            <div className="space-y-4">
              {checkoutData.items.map(item => (
                <div key={item.id} className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-b-0">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">{item.name}</h3>
                    <div className="text-sm text-gray-600 mt-1">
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
          </div>
          
          {/* Payment Method */}
          <div className="bg-white rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">支付方式</h2>
            <div className="space-y-3">
              {paymentMethods.map(method => {
                const IconComponent = method.icon;
                return (
                  <div
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id as any)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      paymentMethod === method.id
                        ? 'border-black bg-gray-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <IconComponent className={`h-5 w-5 ${method.color}`} />
                        <span className="font-medium text-gray-900">{method.name}</span>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 transition-all ${
                        paymentMethod === method.id
                          ? 'border-black bg-black'
                          : 'border-gray-300'
                      }`}>
                        {paymentMethod === method.id && (
                          <div className="w-full h-full rounded-full bg-white scale-50" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="bg-white rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">订单金额</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>商品总价 ({checkoutData.totalQuantity}件)</span>
                <span>¥{checkoutData.totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>运费</span>
                <span>{shippingFee === 0 ? '免费' : `¥${shippingFee.toFixed(2)}`}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between font-bold text-lg">
                  <span className="text-gray-900">实付款</span>
                  <span className="text-red-600">¥{finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Submit Button */}
        <div className="mt-8 sticky bottom-0 bg-white border-t border-gray-200 p-4 -mx-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="text-right">
              <p className="text-sm text-gray-600">实付款</p>
              <p className="text-xl font-bold text-red-600">¥{finalTotal.toFixed(2)}</p>
            </div>
            <Button
              size="lg"
              onClick={handleSubmitOrder}
              disabled={loading || !selectedAddress}
              className="min-w-[120px]"
            >
              {loading ? '提交中...' : '提交订单'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}