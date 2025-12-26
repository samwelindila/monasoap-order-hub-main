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
      <section className="relative py-12 md:py-20 lg:py-28 overflow-hidden">
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in">
                Experience Powerful <span className="block text-primary mt-2">Cleanliness</span>
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in">
                Discover MonaSoap, a high-quality multipurpose liquid soap designed for everyday hygiene and cleaning. Effective for washing clothes, utensils, floors, toilets, and personal bathing, MonaSoap delivers deep cleanliness, 
                removes tough dirt, and leaves surfaces and skin fresh and hygienic.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in">
                <Button variant="ocean" size="xl" onClick={() => onNavigate('order')} className="group">
                  <ShoppingCart className="w-5 h-5" />Order Now<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
            <div className="animate-fade-in">
              <img src={heroSoap} alt="MonaSoap Premium Liquid Soap" className="relative w-full max-w-md mx-auto lg:max-w-full rounded-2xl shadow-2xl hover-scale" />
            </div>
          </div>
        </div>
      </section>

      {/* Announcements Video */}
{announcements.length > 0 && (
  <section className="py-16 md:py-24 bg-muted/50">
    <div className="container px-4">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-10">Latest Announcements</h2>
      
      <div className={`${announcements.length === 1 ? 'max-w-4xl mx-auto' : 'grid gap-6 md:gap-8'} ${
        announcements.length === 2 ? 'md:grid-cols-2 max-w-6xl mx-auto' : 
        announcements.length === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 
        'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
      }`}>
        {announcements.slice(0, 4).map((announcement) => (
          <div 
            key={announcement.id} 
            className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col"
          >
            {/* Video Container with Phone-like Frame */}
            <div className="relative p-3 bg-gradient-to-b from-gray-900 to-black">
              {/* Optional Phone Frame */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
              
              <div className="relative rounded-xl overflow-hidden border-4 border-gray-800 shadow-inner">
                <video 
                  src={announcement.video_url} 
                  controls 
                  controlsList="nodownload"
                  className="w-full aspect-[9/16] md:aspect-[9/16] object-cover bg-black"
                  poster=""
                  playsInline
                  preload="metadata"
                >
                  <source src={announcement.video_url} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                {/* Optional Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <div className="bg-black/50 rounded-full p-4">
                    <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              </div>
              
              {/* Optional Phone Bottom */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-1 bg-gray-800 rounded-full"></div>
            </div>
            
            {announcement.title && (
              <div className="p-4 md:p-5 flex-grow">
                <p className="font-semibold text-base md:text-lg text-foreground line-clamp-2">
                  {announcement.title}
                </p>
                {announcement.description && (
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {announcement.description}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Optional Full-screen Modal for Video */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl">
            <button 
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
            <video 
              src={selectedVideo} 
              controls 
              autoPlay
              className="w-full rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  </section>
)}
      {/* Features - Redesigned with attractive blue theme */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-blue-50/30 via-white to-blue-50/10 dark:from-gray-900/30 dark:via-gray-950 dark:to-gray-900/30">
        <div className="container px-4">
          <div className="text-center mb-14">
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