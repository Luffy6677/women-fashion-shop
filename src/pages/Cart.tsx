import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, updateCartItemQuantity, removeFromCart, clearCart, isAuthenticated } = useStore();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  
  // 如果未登录，重定向到登录页
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, navigate]);
  
  const handleSelectItem = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };
  
  const handleSelectAll = () => {
    if (selectedItems.length === cart.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cart.map(item => item.id));
    }
  };
  
  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      setSelectedItems(prev => prev.filter(id => id !== itemId));
      toast.success('商品已移除');
    } else {
      updateCartItemQuantity(itemId, newQuantity);
    }
  };
  
  const handleRemoveItem = (itemId: string) => {
    removeFromCart(itemId);
    setSelectedItems(prev => prev.filter(id => id !== itemId));
    toast.success('商品已移除');
  };
  
  const handleClearCart = () => {
    clearCart();
    setSelectedItems([]);
    toast.success('购物车已清空');
  };
  
  const selectedCartItems = cart.filter(item => selectedItems.includes(item.id));
  const totalPrice = selectedCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQuantity = selectedCartItems.reduce((sum, item) => sum + item.quantity, 0);
  
  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      toast.error('请选择要结算的商品');
      return;
    }
    
    // 将选中的商品信息传递给订单确认页
    const checkoutData = {
      items: selectedCartItems,
      totalPrice,
      totalQuantity
    };
    
    // 存储到 sessionStorage 以便订单确认页使用
    sessionStorage.setItem('checkoutData', JSON.stringify(checkoutData));
    navigate('/checkout');
  };
  
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-16">
            <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">购物车是空的</h2>
            <p className="text-gray-600 mb-8">快去挑选心仪的商品吧！</p>
            <Button onClick={() => navigate('/products')} size="lg">
              去购物
            </Button>
          </div>
        </main>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            购物车 ({cart.length})
          </h1>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Select All */}
            <div className="bg-white rounded-lg p-4 flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedItems.length === cart.length && cart.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black"
                />
                <span className="font-medium text-gray-900">全选</span>
              </label>
              
              <button
                onClick={handleClearCart}
                className="text-red-600 hover:text-red-700 text-sm font-medium"
              >
                清空购物车
              </button>
            </div>
            
            {/* Cart Items List */}
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="bg-white rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => handleSelectItem(item.id)}
                      className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black mt-2"
                    />
                    
                    {/* Product Image */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 mb-1 truncate">
                        {item.name}
                      </h3>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>颜色: {item.selectedColor}</p>
                        <p>尺码: {item.selectedSize}</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3">
                          {/* Quantity Controls */}
                          <div className="flex items-center border border-gray-300 rounded-md">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              className="p-1 hover:bg-gray-100 transition-colors"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="px-3 py-1 min-w-[2.5rem] text-center text-sm">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              className="p-1 hover:bg-gray-100 transition-colors"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          
                          {/* Remove Button */}
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            className="p-1 text-red-600 hover:text-red-700 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        
                        {/* Price */}
                        <div className="text-right">
                          <p className="font-bold text-gray-900">¥{item.price}</p>
                          <p className="text-sm text-gray-600">
                            小计: ¥{(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 sticky top-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4">订单摘要</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">已选商品 ({selectedItems.length})</span>
                  <span className="text-gray-900">{totalQuantity} 件</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">商品总价</span>
                  <span className="text-gray-900">¥{totalPrice.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">运费</span>
                  <span className="text-gray-900">
                    {totalPrice >= 99 ? '免费' : '¥10.00'}
                  </span>
                </div>
                
                {totalPrice < 99 && totalPrice > 0 && (
                  <div className="text-xs text-orange-600 bg-orange-50 p-2 rounded">
                    再购买 ¥{(99 - totalPrice).toFixed(2)} 即可免运费
                  </div>
                )}
                
                <div className="border-t pt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span className="text-gray-900">合计</span>
                    <span className="text-gray-900">
                      ¥{(totalPrice + (totalPrice >= 99 || totalPrice === 0 ? 0 : 10)).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
              
              <Button
                size="lg"
                className="w-full"
                onClick={handleCheckout}
                disabled={selectedItems.length === 0}
              >
                去结算 ({selectedItems.length})
              </Button>
              
              <div className="mt-4 text-center">
                <button
                  onClick={() => navigate('/products')}
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  继续购物
                </button>
              </div>
              
              {/* Security Info */}
              <div className="mt-6 pt-6 border-t">
                <div className="text-xs text-gray-500 space-y-2">
                  <p>✓ 7天无理由退换</p>
                  <p>✓ 正品保证</p>
                  <p>✓ 全国包邮</p>
                  <p>✓ 安全支付</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}