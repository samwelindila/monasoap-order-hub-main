import { useState, useEffect } from 'react';
import { User, Phone, Mail, MapPin, Package, ShoppingCart, AlertTriangle, CheckCircle, Plus, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useProducts } from '@/hooks/useProducts';
import { useCreateOrder, Order } from '@/hooks/useOrders';
import { Product } from '@/lib/types';
import { toast } from 'sonner';

interface OrderPageProps {
  selectedProduct: Product | null;
  onNavigate: (page: string) => void;
  onLoginClick: () => void;
}

export function OrderPage({ selectedProduct, onNavigate, onLoginClick }: OrderPageProps) {
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const { user } = useAuth();
  const { data: profile } = useProfile();
  const { data: products = [] } = useProducts();
  const createOrder = useCreateOrder();
  
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', address: '', productId: '', quantity: '1' });

  useEffect(() => {
    if (profile) {
      setFormData(prev => ({ ...prev, name: profile.name || '', phone: profile.phone || '', email: profile.email, address: profile.address || '' }));
    }
  }, [profile]);

  useEffect(() => {
    if (selectedProduct) setFormData(prev => ({ ...prev, productId: selectedProduct.id }));
  }, [selectedProduct]);

  const selectedProductData = products.find(p => p.id === formData.productId);
  const totalAmount = selectedProductData ? selectedProductData.price * parseInt(formData.quantity) : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to place an order'); return; }
    if (!selectedProductData) { toast.error('Please select a product'); return; }

    const result = await createOrder.mutateAsync({
      product_id: selectedProductData.id,
      product_name: selectedProductData.name,
      quantity: parseInt(formData.quantity),
      total_amount: totalAmount,
      customer_name: formData.name,
      customer_email: formData.email,
      customer_phone: formData.phone,
      delivery_address: formData.address,
    });
    setConfirmedOrder(result);
  };

  if (confirmedOrder) {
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
        
        {/* Payment Methods Section */}
        <div className="mb-10 p-5 rounded-xl bg-blue-50/50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 animate-fade-in">
          <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-3 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Njia Rahisi ya Kulipia
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 dark:text-blue-300 text-sm font-bold">1</span>
              </div>
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-200">Lipa Namba ya MIX (YAS)</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Tuma pesa kupitia MIX kwa namba ya YAS. Unaweza kulipa kwa M-Pesa, Tigo Pesa, na Airtel Money.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 dark:text-blue-300 text-sm font-bold">2</span>
              </div>
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-200">Cash on Delivery (COD)</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Lipa pesa taslimu wakati wa kupokea bidhaa yako. Hakuna malipo ya ziada kwa huduma hii.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-blue-200/50 dark:border-blue-700/30">
            <p className="text-sm text-blue-600 dark:text-blue-400">
              <span className="font-semibold">Maelekezo:</span> Baada ya kuagiza, utapokea ujumbe wa maelekezo kamili ya malipo kupitia WhatsApp au SMS.
            </p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start animate-fade-in">
          <Button 
            variant="ocean" 
            size="xl" 
            onClick={() => onNavigate('order')} 
            className="group px-8 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ShoppingCart className="w-5 h-5" />
            Agiza Sasa
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1 group-hover:scale-110" />
          </Button>
          
          <Button 
            variant="outline" 
            size="xl" 
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} 
            className="group border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30"
          >
            <span>Tazama Bidhaa</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        
        {/* Trust indicators */}
        <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-6 animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Urahisi wa Kulipia</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Upesi wa Uwasilishaji</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Hakuna Bei ya Ziada</span>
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
          
          {/* Floating badges */}
          <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span className="font-semibold text-sm">Imependekezwa</span>
          </div>
          
          <div className="absolute -top-4 -left-4 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
            <span className="font-bold text-lg">₦</span>
            <span className="font-semibold text-sm">Bei Nafuu</span>
          </div>
        </div>
        
        {/* Payment method icons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
              <span className="text-green-600 dark:text-green-300 text-xs font-bold">M</span>
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">M-Pesa</span>
          </div>
          
          <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
              <span className="text-orange-600 dark:text-orange-300 text-xs font-bold">T</span>
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Tigo Pesa</span>
          </div>
          
          <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center">
              <span className="text-red-600 dark:text-red-300 text-xs font-bold">A</span>
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Airtel Money</span>
          </div>
          
          <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              <span className="text-gray-600 dark:text-gray-300 text-xs font-bold">₦</span>
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Cash</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  }

  return (
    <div className="py-12 animate-fade-in">
      <div className="container max-w-2xl">
        <div className="text-center mb-8"><h1 className="text-3xl font-bold text-foreground mb-2">Place Your Order</h1></div>
        {!user && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 flex items-center gap-4">
            <AlertTriangle className="w-6 h-6 text-yellow-600 shrink-0" />
            <div className="flex-1"><p className="font-medium">Login Required</p></div>
            <Button size="sm" onClick={onLoginClick}>Login Now</Button>
          </div>
        )}
        <form onSubmit={handleSubmit} className="bg-card rounded-xl p-8 shadow-card space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Full Name</Label><div className="relative"><User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" /><Input className="pl-11" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required disabled={!user} /></div></div>
            <div className="space-y-2"><Label>Phone</Label><div className="relative"><Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" /><Input className="pl-11" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required disabled={!user} /></div></div>
          </div>
          <div className="space-y-2"><Label>Email</Label><div className="relative"><Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" /><Input className="pl-11" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required disabled={!user} /></div></div>
          <div className="space-y-2"><Label>Delivery Address</Label><div className="relative"><MapPin className="absolute left-3.5 top-3 w-5 h-5 text-muted-foreground" /><Textarea className="pl-11 min-h-[80px]" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} required disabled={!user} /></div></div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Select Product</Label><Select value={formData.productId} onValueChange={(v) => setFormData({ ...formData, productId: v })} disabled={!user}><SelectTrigger><Package className="w-5 h-5 text-muted-foreground mr-2" /><SelectValue placeholder="Choose a product" /></SelectTrigger><SelectContent>{products.map((p) => (<SelectItem key={p.id} value={p.id}>{p.name} - ${p.price.toFixed(2)}</SelectItem>))}</SelectContent></Select></div>
            <div className="space-y-2"><Label>Quantity</Label><Select value={formData.quantity} onValueChange={(v) => setFormData({ ...formData, quantity: v })} disabled={!user}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{[1,2,3,4,5,6,7,8,9,10].map((n) => (<SelectItem key={n} value={n.toString()}>{n}</SelectItem>))}</SelectContent></Select></div>
          </div>
          {selectedProductData && (<div className="bg-primary/5 rounded-xl p-4 border border-primary/20"><div className="flex justify-between items-center"><div><p className="text-sm text-muted-foreground">Order Total</p><p className="text-2xl font-bold text-primary">${totalAmount.toFixed(2)}</p></div></div></div>)}
          <Button type="submit" className="w-full" size="lg" disabled={!user || createOrder.isPending}><ShoppingCart className="w-5 h-5" />{createOrder.isPending ? 'Placing Order...' : 'Place Order'}</Button>
        </form>
      </div>
    </div>
  );
}
