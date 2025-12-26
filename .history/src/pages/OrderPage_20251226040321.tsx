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
  
  const [formData, setFormData] = useState({ 
    name: '', 
    phone: '', 
    email: '', 
    address: '', 
    productId: '', 
    quantity: '1' 
  });

  useEffect(() => {
    if (profile) {
      setFormData(prev => ({ 
        ...prev, 
        name: profile.name || '', 
        phone: profile.phone || '', 
        email: profile.email, 
        address: profile.address || '' 
      }));
    }
  }, [profile]);

  useEffect(() => {
    if (selectedProduct) setFormData(prev => ({ ...prev, productId: selectedProduct.id }));
  }, [selectedProduct]);

  // Format currency to Tsh
  const formatCurrency = (amount: number) => {
    return `Tsh ${amount.toLocaleString('en-US')}`;
  };

  const selectedProductData = products.find(p => p.id === formData.productId);
  const totalAmount = selectedProductData ? selectedProductData.price * parseInt(formData.quantity) : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { 
      toast.error('Tafadhali ingia kwenye akaunti yako kuagiza'); 
      return; 
    }
    if (!selectedProductData) { 
      toast.error('Tafadhali chagua bidhaa'); 
      return; 
    }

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
    return (
      <div className="py-12 animate-fade-in">
        <div className="container max-w-2xl">
          <div className="bg-card rounded-xl p-8 md:p-12 shadow-card text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <CheckCircle className="w-12 h-12" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-3">Agizo Limepokelewa!</h1>
            <p className="text-muted-foreground mb-8">
              Tutalishughulikia haraka na tutawasiliana nawe kwa maelekezo ya utoaji.
            </p>
            
            <div className="bg-muted rounded-xl p-6 text-left mb-8">
              <h3 className="font-semibold mb-4">Muhtasari wa Agizo</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Nambari ya Agizo:</span>
                  <span className="font-medium">{confirmedOrder.id.slice(0, 8)}...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bidhaa:</span>
                  <span className="font-medium">{confirmedOrder.product_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Idadi:</span>
                  <span className="font-medium">{confirmedOrder.quantity}</span>
                </div>
                <hr />
                <div className="flex justify-between text-base">
                  <span className="font-semibold">Jumla:</span>
                  <span className="font-bold text-primary">
                    {formatCurrency(confirmedOrder.total_amount)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Maelekezo ya Malipo</h4>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                Tutakutumia ujumbe kupitia WhatsApp au SMS yenye maelekezo kamili ya malipo kupitia MIX 
                (M-Pesa, Tigo Pesa, Airtel Money) au unaweza kulipa pesa taslimu wakati wa kupokea bidhaa.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Button onClick={() => setConfirmedOrder(null)}>
                <Plus className="w-4 h-4" />
                Agiza Tena
              </Button>
              <Button variant="outline" onClick={() => onNavigate('dashboard')}>
                <List className="w-4 h-4" />
                Angalia Agizo Zangu
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 animate-fade-in">
      <div className="container max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Agiza Sasa</h1>
          <p className="text-muted-foreground">Jaza maelezo yako ili kuagiza MonaSoap</p>
        </div>
        
        {!user && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 flex items-center gap-4">
            <AlertTriangle className="w-6 h-6 text-yellow-600 shrink-0" />
            <div className="flex-1">
              <p className="font-medium">Inahitajika Kuingia</p>
              <p className="text-sm text-yellow-700">Lazima uwe umeingia kwenye akaunti yako kuweza kuagiza</p>
            </div>
            <Button size="sm" onClick={onLoginClick}>Ingia Sasa</Button>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="bg-card rounded-xl p-8 shadow-card space-y-6">
          {/* Personal Information */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Jina Kamili</Label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  className="pl-11" 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                  required 
                  disabled={!user} 
                  placeholder="Andika jina lako kamili"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Nambari ya Simu</Label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  className="pl-11" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                  required 
                  disabled={!user}
                  placeholder="07xxxxxxxx"
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Barua Pepe</Label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                className="pl-11" 
                type="email"
                value={formData.email} 
                onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                required 
                disabled={!user}
                placeholder="example@email.com"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Anwani ya Utoaji</Label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-3 w-5 h-5 text-muted-foreground" />
              <Textarea 
                className="pl-11 min-h-[80px]" 
                value={formData.address} 
                onChange={(e) => setFormData({ ...formData, address: e.target.value })} 
                required 
                disabled={!user}
                placeholder="Andika anwani kamili ya nyumba/kazi"
              />
            </div>
          </div>
          
          {/* Product Selection */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Chagua Bidhaa</Label>
              <Select 
                value={formData.productId} 
                onValueChange={(v) => setFormData({ ...formData, productId: v })} 
                disabled={!user}
              >
                <SelectTrigger>
                  <Package className="w-5 h-5 text-muted-foreground mr-2" />
                  <SelectValue placeholder="Chagua bidhaa" />
                </SelectTrigger>
                <SelectContent>
                  {products.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name} - {formatCurrency(p.price)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Idadi</Label>
              <Select 
                value={formData.quantity} 
                onValueChange={(v) => setFormData({ ...formData, quantity: v })} 
                disabled={!user}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <SelectItem key={n} value={n.toString()}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {/* Order Summary */}
          {selectedProductData && (
            <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
              <h3 className="font-semibold mb-4">Muhtasari wa Agizo</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bidhaa:</span>
                  <span className="font-medium">{selectedProductData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bei ya Kipindi:</span>
                  <span className="font-medium">{formatCurrency(selectedProductData.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Idadi:</span>
                  <span className="font-medium">{formData.quantity}</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between text-lg">
                  <span className="font-semibold">Jumla ya Kulipia:</span>
                  <span className="font-bold text-primary text-xl">
                    {formatCurrency(totalAmount)}
                  </span>
                </div>
              </div>
            </div>
          )}
          
          {/* Payment Methods Info */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              <strong>Njia za Malipo:</strong> Baada ya kuagiza, utapokea maelekezo ya malipo kupitia MIX 
              (M-Pesa, Tigo Pesa, Airtel Money) au unaweza kulipa pesa taslimu wakati wa kupokea bidhaa.
            </p>
          </div>
          
          <Button 
            type="submit" 
            className="w-full" 
            size="lg" 
            disabled={!user || createOrder.isPending || !selectedProductData}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            {createOrder.isPending ? 'Inatumwa...' : 'Tuma Agizo'}
          </Button>
        </form>
      </div>
    </div>
  );
}