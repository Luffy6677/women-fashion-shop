import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/store/useStore';
import { mockProducts } from '@/data/mockData';

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const { products, setProducts, filters, setFilters, sortBy, setSortBy } = useStore();
  
  // 从URL参数获取初始筛选条件
  const categoryFromUrl = searchParams.get('category') || '';
  const searchFromUrl = searchParams.get('search') || '';
  const filterFromUrl = searchParams.get('filter') || '';
  
  useEffect(() => {
    // 初始化商品数据
    setProducts(mockProducts);
    
    // 设置初始筛选条件
    if (categoryFromUrl) {
      setFilters({ category: categoryFromUrl });
    }
  }, [setProducts, setFilters, categoryFromUrl]);
  
  // 筛选和排序商品
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];
    
    // 按分类筛选
    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category);
    }
    
    // 按搜索关键词筛选
    if (searchFromUrl) {
      const searchLower = searchFromUrl.toLowerCase();
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower)
      );
    }
    
    // 按特殊筛选条件
    if (filterFromUrl === 'new') {
      filtered = filtered.filter(product => product.isNew);
    } else if (filterFromUrl === 'hot') {
      filtered = filtered.filter(product => product.isHot);
    }
    
    // 按价格区间筛选
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );
    
    // 按尺码筛选
    if (filters.sizes.length > 0) {
      filtered = filtered.filter(product => 
        filters.sizes.some(size => product.sizes.includes(size))
      );
    }
    
    // 按颜色筛选
    if (filters.colors.length > 0) {
      filtered = filtered.filter(product => 
        filters.colors.some(color => product.colors.includes(color))
      );
    }
    
    // 排序
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'sales':
        filtered.sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        // 默认排序：新品 > 热销 > 评分
        filtered.sort((a, b) => {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          if (a.isHot && !b.isHot) return -1;
          if (!a.isHot && b.isHot) return 1;
          return b.rating - a.rating;
        });
    }
    
    return filtered;
  }, [products, filters, sortBy, searchFromUrl, filterFromUrl]);
  
  const handleCategoryFilter = (category: string) => {
    const newFilters = { ...filters, category: category === filters.category ? '' : category };
    setFilters(newFilters);
    
    // 更新URL
    const newParams = new URLSearchParams(searchParams);
    if (newFilters.category) {
      newParams.set('category', newFilters.category);
    } else {
      newParams.delete('category');
    }
    setSearchParams(newParams);
  };
  
  const handlePriceRangeFilter = (min: number, max: number) => {
    setFilters({ priceRange: [min, max] });
  };
  
  const handleSizeFilter = (size: string) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    setFilters({ sizes: newSizes });
  };
  
  const handleColorFilter = (color: string) => {
    const newColors = filters.colors.includes(color)
      ? filters.colors.filter(c => c !== color)
      : [...filters.colors, color];
    setFilters({ colors: newColors });
  };
  
  const clearFilters = () => {
    setFilters({
      category: '',
      priceRange: [0, 1000],
      sizes: [],
      colors: []
    });
    setSortBy('default');
    setSearchParams({});
  };
  
  const categories = ['连衣裙', '上衣', '下装', '外套', '配饰'];
  const sizes = ['S', 'M', 'L', 'XL'];
  const colors = ['黑色', '白色', '米色', '深蓝色', '深灰色'];
  const priceRanges = [
    { label: '全部价格', min: 0, max: 1000 },
    { label: '¥0-199', min: 0, max: 199 },
    { label: '¥200-399', min: 200, max: 399 },
    { label: '¥400-599', min: 400, max: 599 },
    { label: '¥600以上', min: 600, max: 1000 }
  ];
  
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {categoryFromUrl || searchFromUrl || (filterFromUrl === 'new' ? '新品' : filterFromUrl === 'hot' ? '热销商品' : '全部商品')}
            </h1>
            <p className="text-gray-600 mt-1">
              共 {filteredAndSortedProducts.length} 件商品
            </p>
          </div>
          
          {/* Mobile Filter Button */}
          <Button
            variant="outline"
            size="sm"
            className="md:hidden"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4 mr-1" />
            筛选
          </Button>
        </div>
        
        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className={`w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden'} md:block`}>
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900">筛选条件</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  清除全部
                </button>
              </div>
              
              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">商品分类</h4>
                <div className="space-y-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => handleCategoryFilter(category)}
                      className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                        filters.category === category
                          ? 'bg-black text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">价格区间</h4>
                <div className="space-y-2">
                  {priceRanges.map(range => (
                    <button
                      key={range.label}
                      onClick={() => handlePriceRangeFilter(range.min, range.max)}
                      className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                        filters.priceRange[0] === range.min && filters.priceRange[1] === range.max
                          ? 'bg-black text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Sizes */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">尺码</h4>
                <div className="flex flex-wrap gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => handleSizeFilter(size)}
                      className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                        filters.sizes.includes(size)
                          ? 'bg-black text-white border-black'
                          : 'text-gray-700 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Colors */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">颜色</h4>
                <div className="flex flex-wrap gap-2">
                  {colors.map(color => {
                    const colorMap: Record<string, string> = {
                      '黑色': 'bg-black',
                      '白色': 'bg-white border-2 border-gray-300',
                      '米色': 'bg-yellow-100',
                      '深蓝色': 'bg-blue-900',
                      '深灰色': 'bg-gray-600'
                    };
                    
                    return (
                      <button
                        key={color}
                        onClick={() => handleColorFilter(color)}
                        className={`w-8 h-8 rounded-full ${colorMap[color]} ${
                          filters.colors.includes(color)
                            ? 'ring-2 ring-black ring-offset-2'
                            : 'hover:ring-2 hover:ring-gray-300 hover:ring-offset-2'
                        }`}
                        title={color}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>
          
          {/* Main Content */}
          <div className="flex-1">
            {/* Sort Options */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">排序方式：</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                >
                  <option value="default">默认排序</option>
                  <option value="price-asc">价格从低到高</option>
                  <option value="price-desc">价格从高到低</option>
                  <option value="sales">销量排序</option>
                  <option value="rating">评分排序</option>
                  <option value="newest">最新上架</option>
                </select>
              </div>
              
              {/* Mobile Filter Toggle */}
              <Button
                variant="outline"
                size="sm"
                className="md:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-4 w-4 mr-1" />
                {showFilters ? '隐藏筛选' : '显示筛选'}
              </Button>
            </div>
            
            {/* Products Grid */}
            {filteredAndSortedProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {filteredAndSortedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-500 text-lg mb-4">没有找到符合条件的商品</p>
                <Button onClick={clearFilters}>清除筛选条件</Button>
              </div>
            )}
          </div>
        </div>
        
        {/* Mobile Filter Overlay */}
        {showFilters && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden">
            <div className="fixed right-0 top-0 h-full w-80 bg-white p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-medium text-gray-900">筛选条件</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              {/* Same filter content as desktop sidebar */}
              {/* ... (same filter components) ... */}
              
              <div className="mt-6 pt-6 border-t">
                <Button
                  className="w-full"
                  onClick={() => setShowFilters(false)}
                >
                  应用筛选
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}