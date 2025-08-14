import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Carousel } from '@/components/Carousel';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/store/useStore';
import { mockProducts, bannerImages } from '@/data/mockData';

export default function Home() {
  const { products, setProducts } = useStore();
  
  useEffect(() => {
    // 初始化商品数据
    setProducts(mockProducts);
  }, [setProducts]);
  
  // 获取新品（前8个）
  const newProducts = products.filter(p => p.isNew).slice(0, 8);
  
  // 获取热销商品（前8个）
  const hotProducts = products.filter(p => p.isHot).slice(0, 8);
  
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        {/* Hero Carousel */}
        <section className="mb-12">
          <Carousel items={bannerImages} />
        </section>
        
        {/* New Products Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">新品推荐</h2>
              <p className="text-gray-600">发现最新时尚单品</p>
            </div>
            <Link to="/products?filter=new">
              <Button variant="outline">查看全部</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {newProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
        
        {/* Hot Products Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">热销商品</h2>
              <p className="text-gray-600">人气爆款，不容错过</p>
            </div>
            <Link to="/products?filter=hot">
              <Button variant="outline">查看全部</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {hotProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
        
        {/* Categories Section */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">商品分类</h2>
              <p className="text-gray-600">探索不同风格的时尚单品</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {['连衣裙', '上衣', '下装', '外套', '配饰'].map((category, index) => {
                const categoryImages = [
                  'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20dress%20category%20minimalist%20style&image_size=square',
                  'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=women%20tops%20category%20minimalist%20style&image_size=square',
                  'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=women%20bottoms%20category%20minimalist%20style&image_size=square',
                  'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=women%20outerwear%20category%20minimalist%20style&image_size=square',
                  'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=women%20accessories%20category%20minimalist%20style&image_size=square'
                ];
                
                return (
                  <Link
                    key={category}
                    to={`/products?category=${encodeURIComponent(category)}`}
                    className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={categoryImages[index]}
                        alt={category}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4 text-center">
                      <h3 className="font-medium text-gray-900">{category}</h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
        
        {/* Newsletter Section */}
        <section className="bg-black text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">订阅我们的时尚资讯</h2>
            <p className="text-gray-300 mb-8">第一时间获取新品上架和优惠信息</p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="输入您的邮箱地址"
                className="flex-1 px-4 py-3 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button variant="secondary" size="lg">
                订阅
              </Button>
            </form>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">FASHION</h3>
              <p className="text-gray-400 text-sm">
                致力于为现代女性提供简约优雅的时尚单品
              </p>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">购物指南</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">尺码指南</a></li>
                <li><a href="#" className="hover:text-white">配送信息</a></li>
                <li><a href="#" className="hover:text-white">退换政策</a></li>
                <li><a href="#" className="hover:text-white">支付方式</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">客户服务</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">联系我们</a></li>
                <li><a href="#" className="hover:text-white">常见问题</a></li>
                <li><a href="#" className="hover:text-white">订单查询</a></li>
                <li><a href="#" className="hover:text-white">会员中心</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">关注我们</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">微信公众号</a></li>
                <li><a href="#" className="hover:text-white">微博</a></li>
                <li><a href="#" className="hover:text-white">小红书</a></li>
                <li><a href="#" className="hover:text-white">抖音</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 FASHION. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}