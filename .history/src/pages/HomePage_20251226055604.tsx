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

      {/* Announcements Video Section */}
{announcements.length > 0 && (
  <section className="py-20 md:py-28 bg-gradient-to-b from-background to-muted/30">
    <div className="container px-4 sm:px-6">
      {/* Section Header */}
      <div className="text-center mb-12 md:mb-16">
        <div className="inline-flex items-center gap-2 text-primary/70 mb-3">
          <div className="h-[2px] w-6 bg-primary/50"></div>
          <span className="text-sm font-medium tracking-wider uppercase">Updates</span>
          <div className="h-[2px] w-6 bg-primary/50"></div>
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          Latest <span className="text-primary">Announcements</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Stay updated with our most recent news and important updates
        </p>
      </div>

      {/* Video Grid */}
      <div className={`grid gap-6 md:gap-8 ${announcements.length === 1 ? 'max-w-4xl mx-auto' : announcements.length === 2 ? 'md:grid-cols-2 max-w-6xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
        {announcements.slice(0, 3).map((announcement) => (
          <article 
            key={announcement.id} 
            className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-border/50 hover:border-primary/20"
          >
            {/* Video Container */}
            <div className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              <video 
                src={announcement.video_url} 
                controls 
                className="w-full aspect-[16/9] object-cover group-hover:scale-[1.02] transition-transform duration-500"
                poster=""
              />
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-14 h-14 bg-primary/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                </div>
              </div>
            </div>

            {/* Content */}
            {announcement.title && (
              <div className="p-6 md:p-7 bg-gradient-to-b from-card to-card/95">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-foreground leading-tight mb-2 group-hover:text-primary transition-colors duration-300">
                      {announcement.title}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mt-4">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Recently added
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* View All CTA (Optional) */}
      {announcements.length > 3 && (
        <div className="text-center mt-12 pt-8 border-t border-border/50">
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 hover:bg-primary/20 text-primary font-medium rounded-lg transition-all duration-300 hover:gap-3 group">
            View All Announcements
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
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