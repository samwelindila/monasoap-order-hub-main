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
