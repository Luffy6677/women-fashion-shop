import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '@/store/useStore';
import { Button } from './ui/Button';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  showQuickAdd = true 
}) => {
  const { addToCart, isAuthenticated } = useStore();
  
  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      toast.error('请先登录');
      return;
    }
    
    // 默认选择第一个尺码和颜色
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];
    
    addToCart(product, defaultSize, defaultColor, 1);
    toast.success('已添加到购物车');
  };
  
  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      <Link to={`/product/${product.id}`}>
        {/* Product Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <span className="bg-black text-white text-xs px-2 py-1 rounded">
                新品
              </span>
            )}
            {product.isHot && (
              <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded">
                热销
              </span>
            )}
            {product.originalPrice && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
                特价
              </span>
            )}
          </div>
          
          {/* Quick Actions */}
          {showQuickAdd && (
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50 transition-colors">
                <Heart className="h-4 w-4 text-gray-600" />
              </button>
            </div>
          )}
          
          {/* Quick Add Button */}
          {showQuickAdd && (
            <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button
                size="sm"
                className="w-full"
                onClick={handleQuickAdd}
              >
                <ShoppingCart className="h-4 w-4 mr-1" />
                快速加购物车
              </Button>
            </div>
          )}
        </div>
        
        {/* Product Info */}
        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2">
            {product.name}
          </h3>
          
          {/* Price */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg font-bold text-gray-900">
              ¥{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ¥{product.originalPrice}
              </span>
            )}
          </div>
          
          {/* Rating and Sales */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <span className="text-yellow-400">★</span>
              <span>{product.rating}</span>
              <span>({product.reviewCount})</span>
            </div>
            {product.salesCount && (
              <span>已售 {product.salesCount}</span>
            )}
          </div>
          
          {/* Available Colors */}
          <div className="flex items-center gap-1 mt-2">
            {product.colors.slice(0, 3).map((color, index) => {
              const colorMap: Record<string, string> = {
                '黑色': 'bg-black',
                '白色': 'bg-white border border-gray-300',
                '米色': 'bg-yellow-100',
                '深蓝色': 'bg-blue-900',
                '深灰色': 'bg-gray-600',
                '灰色': 'bg-gray-400'
              };
              
              return (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full ${colorMap[color] || 'bg-gray-300'}`}
                  title={color}
                />
              );
            })}
            {product.colors.length > 3 && (
              <span className="text-xs text-gray-500">+{product.colors.length - 3}</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};