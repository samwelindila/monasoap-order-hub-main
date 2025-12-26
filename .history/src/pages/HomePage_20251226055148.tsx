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

  // Add this with your other state declarations
const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

// Add this effect to handle escape key
useEffect(() => {
  const handleEscape = (e) => {
    if (e.key === 'Escape' && selectedAnnouncement) {
      setSelectedAnnouncement(null);
      document.body.style.overflow = 'auto';
    }
  };

  document.addEventListener('keydown', handleEscape);
  return () => document.removeEventListener('keydown', handleEscape);
}, [selectedAnnouncement]);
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

      {/* Announcements Video with Modal */}
{announcements.length > 0 && (
  <section className="py-16 md:py-24 bg-muted/50">
    <div className="container">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-10">Latest Announcements</h2>
      <div className={`grid gap-8 ${announcements.length === 1 ? 'max-w-3xl mx-auto' : announcements.length === 2 ? 'md:grid-cols-2 max-w-5xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
        {announcements.slice(0, 3).map((announcement) => (
          <div 
            key={announcement.id} 
            className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
            onClick={() => {
              // Set the selected video for modal
              setSelectedAnnouncement(announcement);
              document.body.style.overflow = 'hidden'; // Prevent scrolling
            }}
          >
            <div className="relative">
              <video 
                src={announcement.video_url} 
                className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-300"
                poster=""
                muted
                playsInline
              />
              {/* Play overlay button */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/90 rounded-full p-4">
                  <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            </div>
            {announcement.title && (
              <div className="p-5 md:p-6">
                <p className="font-semibold text-lg text-foreground">{announcement.title}</p>
                {announcement.date && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {new Date(announcement.date).toLocaleDateString()}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>

    {/* Modal for Full-screen Video View */}
    {selectedAnnouncement && (
      <div 
        className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setSelectedAnnouncement(null);
            document.body.style.overflow = 'auto';
          }
        }}
      >
        <div className="relative w-full max-w-6xl max-h-[90vh] bg-card rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in duration-300">
          {/* Close button */}
          <button
            onClick={() => {
              setSelectedAnnouncement(null);
              document.body.style.overflow = 'auto';
            }}
            className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          {/* Full-screen Video */}
          <div className="relative">
            <video
              src={selectedAnnouncement.video_url}
              controls
              autoPlay
              className="w-full max-h-[70vh] object-contain bg-black"
              controlsList="nodownload"
            />
          </div>

          {/* Blog-style Content */}
          <div className="p-6 md:p-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                {selectedAnnouncement.title}
              </h2>
              
              {/* Meta information */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                {selectedAnnouncement.date && (
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    {new Date(selectedAnnouncement.date).toLocaleDateString()}
                  </span>
                )}
                {selectedAnnouncement.category && (
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">
                    {selectedAnnouncement.category}
                  </span>
                )}
              </div>

              {/* Description */}
              {selectedAnnouncement.description && (
                <div className="prose prose-lg max-w-none text-foreground/80">
                  <p className="whitespace-pre-line">{selectedAnnouncement.description}</p>
                </div>
              )}

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t">
                <button
                  onClick={() => {
                    // Share functionality
                    navigator.clipboard.writeText(window.location.href);
                    // Add toast notification here
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
                  </svg>
                  Share
                </button>
                <button
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = selectedAnnouncement.video_url;
                    link.download = selectedAnnouncement.title || 'announcement_video';
                    link.click();
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                  </svg>
                  Download Video
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )}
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