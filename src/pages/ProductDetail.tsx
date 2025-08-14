import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Heart, Share2, Star, ShoppingCart, Minus, Plus } from 'lucide-react';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/store/useStore';
import { mockProducts, mockReviews, sizeChart } from '@/data/mockData';
import { toast } from 'sonner';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById, addToCart, isAuthenticated } = useStore();
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'care'>('description');
  
  const product = getProductById(id || '');
  const reviews = mockReviews.filter(review => review.productId === id);
  
  useEffect(() => {
    if (!product) {
      navigate('/products');
      return;
    }
    
    // 设置默认选择
    if (product.sizes.length > 0 && !selectedSize) {
      setSelectedSize(product.sizes[0]);
    }
    if (product.colors.length > 0 && !selectedColor) {
      setSelectedColor(product.colors[0]);
    }
  }, [product, navigate, selectedSize, selectedColor]);
  
  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-500">商品不存在</p>
        </div>
      </div>
    );
  }
  
  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('请先登录');
      navigate('/auth');
      return;
    }
    
    if (!selectedSize || !selectedColor) {
      toast.error('请选择尺码和颜色');
      return;
    }
    
    addToCart(product, selectedSize, selectedColor, quantity);
    toast.success('已添加到购物车');
  };
  
  const handleBuyNow = () => {
    if (!isAuthenticated) {
      toast.error('请先登录');
      navigate('/auth');
      return;
    }
    
    if (!selectedSize || !selectedColor) {
      toast.error('请选择尺码和颜色');
      return;
    }
    
    addToCart(product, selectedSize, selectedColor, quantity);
    navigate('/cart');
  };
  
  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };
  
  const colorMap: Record<string, string> = {
    '黑色': 'bg-black',
    '白色': 'bg-white border-2 border-gray-300',
    '米色': 'bg-yellow-100',
    '深蓝色': 'bg-blue-900',
    '深灰色': 'bg-gray-600',
    '灰色': 'bg-gray-400'
  };
  
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              
              {/* Image Indicators */}
              {product.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
            
            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      index === currentImageIndex ? 'border-black' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Product Info */}
          <div className="space-y-6">
            {/* Basic Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                {product.isNew && (
                  <span className="bg-black text-white text-xs px-2 py-1 rounded">新品</span>
                )}
                {product.isHot && (
                  <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded">热销</span>
                )}
              </div>
              
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-gray-900">¥{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">
                      ¥{product.originalPrice}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span>{product.rating}</span>
                  <span>({product.reviewCount} 评价)</span>
                </div>
                {product.salesCount && (
                  <span>已售 {product.salesCount}</span>
                )}
              </div>
            </div>
            
            {/* Color Selection */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">颜色：{selectedColor}</h3>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full ${colorMap[color]} ${
                      selectedColor === color
                        ? 'ring-2 ring-black ring-offset-2'
                        : 'hover:ring-2 hover:ring-gray-300 hover:ring-offset-2'
                    }`}
                    title={color}
                  />
                ))}
              </div>
            </div>
            
            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-gray-900">尺码：{selectedSize}</h3>
                <button
                  onClick={() => setShowSizeChart(!showSizeChart)}
                  className="text-sm text-gray-600 hover:text-gray-900 underline"
                >
                  尺码对照表
                </button>
              </div>
              
              <div className="flex gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-md transition-all ${
                      selectedSize === size
                        ? 'bg-black text-white border-black'
                        : 'text-gray-700 border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              
              {/* Size Chart */}
              {showSizeChart && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-3">尺码对照表 (cm)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2">尺码</th>
                          <th className="text-left py-2">胸围</th>
                          <th className="text-left py-2">腰围</th>
                          <th className="text-left py-2">臀围</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(sizeChart).map(([size, measurements]) => (
                          <tr key={size} className="border-b">
                            <td className="py-2 font-medium">{size}</td>
                            <td className="py-2">{measurements.bust}</td>
                            <td className="py-2">{measurements.waist}</td>
                            <td className="py-2">{measurements.hip}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
            
            {/* Quantity */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">数量</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-300 rounded-md">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                size="lg"
                className="w-full"
                onClick={handleBuyNow}
              >
                立即购买
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                加入购物车
              </Button>
              
              <div className="flex gap-3">
                <Button variant="ghost" size="lg" className="flex-1">
                  <Heart className="h-5 w-5 mr-2" />
                  收藏
                </Button>
                <Button variant="ghost" size="lg" className="flex-1">
                  <Share2 className="h-5 w-5 mr-2" />
                  分享
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {[
                { key: 'description', label: '商品详情' },
                { key: 'reviews', label: `用户评价 (${reviews.length})` },
                { key: 'care', label: '洗护说明' }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.key
                      ? 'border-black text-black'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="py-8">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">{product.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">材质成分</h4>
                    <p className="text-gray-600">{product.material}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">洗护说明</h4>
                    <p className="text-gray-600">{product.careInstructions}</p>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {reviews.length > 0 ? (
                  reviews.map(review => (
                    <div key={review.id} className="border-b border-gray-200 pb-6">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-600">
                            {review.userName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{review.userName}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating
                                      ? 'text-yellow-400 fill-current'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">{review.createdAt}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700">{review.content}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">暂无评价</p>
                )}
              </div>
            )}
            
            {activeTab === 'care' && (
              <div className="prose max-w-none">
                <h4 className="font-medium text-gray-900 mb-4">洗护建议</h4>
                <p className="text-gray-700 mb-4">{product.careInstructions}</p>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h5 className="font-medium text-gray-900 mb-3">通用洗护提示</h5>
                  <ul className="space-y-2 text-gray-700">
                    <li>• 首次穿着前建议清洗</li>
                    <li>• 深浅色衣物分开洗涤</li>
                    <li>• 避免长时间浸泡</li>
                    <li>• 晾晒时避免阳光直射</li>
                    <li>• 熨烫时使用适当温度</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}