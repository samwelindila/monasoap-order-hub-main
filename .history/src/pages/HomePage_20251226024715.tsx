import { useState } from 'react';
import { ShoppingCart, Sparkles, Leaf, Heart, Shield, CheckCircle, ArrowRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProductCard } from '@/components/ProductCard';
import { useProducts } from '@/hooks/useProducts';
import { useAnnouncements } from '@/hooks/useSettings';
import { Product } from '@/lib/types';
import heroSoap from '@/assets/hero-soap.png';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onOrderProduct: (product: Product) => void;
}

export function HomePage({ onNavigate, onOrderProduct }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const { data: products = [], isLoading } = useProducts(searchQuery);
  const { data: announcements = [] } = useAnnouncements();

  const features = [
    { icon: Sparkles, title: 'Natural Ingredients', description: 'Made with plant-based, eco-friendly ingredients' },
    { icon: Leaf, title: 'Eco-Friendly', description: 'Sustainable packaging and production methods' },
    { icon: Heart, title: 'Gentle on Skin', description: 'Dermatologically tested for all skin types' },
    { icon: Shield, title: 'Antibacterial', description: 'Effective against germs while moisturizing' },
  ];

  return (
    <div className="animate-fade-in overflow-x-hidden">
{/* Hero Section */}
<section className="relative py-16 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100/30 dark:from-gray-900 dark:via-gray-950 dark:to-blue-900/20">
  {/* Background decorative elements */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br from-blue-200/40 to-cyan-200/20 blur-3xl dark:from-blue-900/30 dark:to-cyan-900/20"></div>
    <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gradient-to-tr from-blue-100/30 to-cyan-100/20 blur-3xl dark:from-blue-800/20 dark:to-cyan-800/10"></div>
  </div>
  
  <div className="container relative z-10 px-4">
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div className="text-center lg:text-left">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 text-sm font-medium mb-6 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          Premium Multipurpose Cleaner
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight animate-fade-in">
          Experience <span className="block">Powerful 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 dark:from-blue-400 dark:via-blue-300 dark:to-cyan-300">
              Cleanliness
            </span>
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-xl mx-auto lg:mx-0 mb-10 animate-fade-in leading-relaxed">
          Discover <span className="font-semibold text-blue-600 dark:text-blue-400">MonaSoap</span>, a high-quality multipurpose liquid soap designed for everyday hygiene and cleaning. Effective for washing clothes, utensils, floors, toilets, and personal bathing, MonaSoap delivers deep cleanliness, removes tough dirt, and leaves surfaces and skin fresh and hygienic.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start animate-fade-in">
          <Button 
            variant="ocean" 
            size="xl" 
            onClick={() => onNavigate('order')} 
            className="group px-8 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ShoppingCart className="w-5 h-5" />
            Order Now
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1 group-hover:scale-110" />
          </Button>
          
          <Button 
            variant="outline" 
            size="xl" 
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} 
            className="group border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30"
          >
            <span>Explore Products</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        
        {/* Trust indicators */}
        <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-6 animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">All Skin Types</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Eco-Friendly</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">100% Natural</span>
          </div>
        </div>
      </div>
      
      <div className="relative animate-fade-in">
        {/* Image container with decorative elements */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-3xl blur-xl opacity-50"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500 border-8 border-white dark:border-gray-800">
            <img 
              src={heroSoap} 
              alt="MonaSoap Premium Liquid Soap" 
              className="w-full h-auto transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          
          {/* Floating badge */}
          <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span className="font-semibold text-sm">#1 Choice</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Announcements Video */}
      {announcements.length > 0 && (
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-10">Latest Announcements</h2>
            <div className={`grid gap-8 ${announcements.length === 1 ? 'max-w-3xl mx-auto' : announcements.length === 2 ? 'md:grid-cols-2 max-w-5xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
              {announcements.slice(0, 3).map((announcement) => (
                <div key={announcement.id} className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="relative">
                    <video 
                      src={announcement.video_url} 
                      controls 
                      className="w-full aspect-[16/10] object-cover"
                      poster=""
                    />
                  </div>
                  {announcement.title && (
                    <div className="p-5 md:p-6">
                      <p className="font-semibold text-lg text-foreground">{announcement.title}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features - Redesigned with attractive blue theme */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-blue-50/30 via-white to-blue-50/10 dark:from-gray-900/30 dark:via-gray-950 dark:to-gray-900/30">
        <div className="container px-4">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 text-sm font-semibold mb-4">
              Premium Benefits
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500 dark:from-blue-400 dark:to-cyan-300">MonaSoap</span>?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-sm md:text-base">
              Experience the perfect blend of purity, care, and sustainability
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {features.map((feature, index) => (
              <div 
                key={feature.title} 
                className="group relative animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient border effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400/50 to-blue-300/50 rounded-2xl blur opacity-0 group-hover:opacity-70 transition-opacity duration-500"></div>
                
                <div className="relative flex flex-col items-center text-center p-5 md:p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-all duration-300 border border-blue-100 dark:border-blue-900/30">
                  
                  {/* Icon with gradient background */}
                  <div className="mb-5">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-400 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                      <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-400 flex items-center justify-center text-white shadow-lg">
                        <feature.icon className="w-7 h-7" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {/* Subtle indicator line */}
                  <div className="mt-4 w-10 h-0.5 bg-gradient-to-r from-blue-300 to-blue-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Trust indicator */}
          <div className="mt-14 text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-50/50 dark:bg-blue-900/20 border border-blue-200/50 dark:border-blue-800/30">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
              <span className="text-blue-700 dark:text-blue-300 text-sm font-medium">
                Trusted by thousands of satisfied customers
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-12 md:py-20" id="products">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">Our Products</h2>
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
            </div>
          </div>
          
          {isLoading ? (
            <div className="text-center py-12"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" /></div>
          ) : products.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">No products found</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} onOrder={onOrderProduct} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}