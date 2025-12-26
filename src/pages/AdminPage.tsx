import { useState } from 'react';
import { Lock, LogIn, ShoppingCart, Users, DollarSign, Package, LogOut, Plus, Trash2, Download, Settings, Upload, Edit, X, Video, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { StatusBadge } from '@/components/StatusBadge';
import { useAuth } from '@/hooks/useAuth';
import { useProducts, useAddProduct, useDeleteProduct, uploadProductImage } from '@/hooks/useProducts';
import { useOrders, useUpdateOrder, getOrdersByPeriod, Order } from '@/hooks/useOrders';
import { useSocialLinks, useUpdateSocialLinks, useAllAnnouncements, useAddAnnouncement, useDeleteAnnouncement, uploadVideo, SocialLinks } from '@/hooks/useSettings';
import { downloadReport } from '@/lib/reportUtils';
import { toast } from 'sonner';

export function AdminPage() {
  const { user, isAdmin, signIn, signOut } = useAuth();
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [activeTab, setActiveTab] = useState('orders');
  const [searchQuery, setSearchQuery] = useState('');
  const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '', image_url: '' });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoTitle, setVideoTitle] = useState('');
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [socialLinks, setSocialLinksState] = useState<SocialLinks>({ instagram: '', whatsapp: '', tiktok: '' });

  const { data: products = [] } = useProducts(activeTab === 'products' ? searchQuery : undefined);
  const { data: orders = [] } = useOrders(activeTab === 'orders' ? searchQuery : undefined);
  const { data: dbSocialLinks } = useSocialLinks();
  const { data: announcements = [] } = useAllAnnouncements();
  
  const addProduct = useAddProduct();
  const deleteProduct = useDeleteProduct();
  const updateOrder = useUpdateOrder();
  const updateSocialLinks = useUpdateSocialLinks();
  const addAnnouncement = useAddAnnouncement();
  const deleteAnnouncement = useDeleteAnnouncement();

  useState(() => { if (dbSocialLinks) setSocialLinksState(dbSocialLinks); });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await signIn(loginData.email, loginData.password);
    if (error) toast.error('Invalid credentials');
  };

  if (!user || !isAdmin) {
    return (
      <div className="py-16 animate-fade-in">
        <div className="container max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full ocean-gradient flex items-center justify-center text-primary-foreground"><Lock className="w-8 h-8" /></div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Login</h1>
            <p className="text-muted-foreground">Access the administration dashboard</p>
          </div>
          <form onSubmit={handleLogin} className="bg-card rounded-xl p-6 md:p-8 shadow-card space-y-5">
            <div className="space-y-2"><Label>Admin Email</Label><Input type="email" value={loginData.email} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} required /></div>
            <div className="space-y-2"><Label>Password</Label><Input type="password" value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} required /></div>
            <Button type="submit" className="w-full" size="lg"><LogIn className="w-5 h-5" />Login to Dashboard</Button>
          </form>
        </div>
      </div>
    );
  }

  const stats = { 
    totalOrders: orders.length, 
    totalRevenue: orders.filter(o => o.status === 'Completed').reduce((s, o) => s + o.total_amount, 0), 
    totalProducts: products.length 
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    let imageUrl = newProduct.image_url;
    if (imageFile) imageUrl = await uploadProductImage(imageFile);
    await addProduct.mutateAsync({ 
      name: newProduct.name, 
      price: parseFloat(newProduct.price), 
      description: newProduct.description, 
      image_url: imageUrl 
    });
    setNewProduct({ name: '', price: '', description: '', image_url: '' });
    setImageFile(null);
  };

  const handleAddAnnouncement = async () => {
    if (!videoFile) { toast.error('Please select a video'); return; }
    const videoUrl = await uploadVideo(videoFile);
    await addAnnouncement.mutateAsync({ title: videoTitle, video_url: videoUrl });
    setVideoFile(null);
    setVideoTitle('');
  };

  const handleDownloadReport = (period: 'day' | 'week' | 'month') => {
    const filtered = getOrdersByPeriod(orders, period);
    if (filtered.length === 0) { toast.error(`No orders for this ${period}`); return; }
    downloadReport(filtered, period === 'day' ? 'Today' : period === 'week' ? 'This Week' : 'This Month', `monasoap_${period}_report`);
  };

  const handleSaveOrder = async () => {
    if (editingOrder) {
      await updateOrder.mutateAsync({ 
        id: editingOrder.id, 
        customer_name: editingOrder.customer_name, 
        customer_email: editingOrder.customer_email, 
        customer_phone: editingOrder.customer_phone, 
        delivery_address: editingOrder.delivery_address, 
        quantity: editingOrder.quantity, 
        total_amount: editingOrder.total_amount, 
        status: editingOrder.status 
      });
      setEditingOrder(null);
    }
  };

  const formatDateTime = (d: string) => new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <div className="py-8 animate-fade-in">
      {editingOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-4 md:p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Edit Order</h3>
              <button onClick={() => setEditingOrder(null)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div><Label>Customer Name</Label><Input value={editingOrder.customer_name} onChange={(e) => setEditingOrder({ ...editingOrder, customer_name: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Email</Label><Input value={editingOrder.customer_email} onChange={(e) => setEditingOrder({ ...editingOrder, customer_email: e.target.value })} /></div>
                <div><Label>Phone</Label><Input value={editingOrder.customer_phone || ''} onChange={(e) => setEditingOrder({ ...editingOrder, customer_phone: e.target.value })} /></div>
              </div>
              <div><Label>Address</Label><Textarea value={editingOrder.delivery_address || ''} onChange={(e) => setEditingOrder({ ...editingOrder, delivery_address: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Quantity</Label><Input type="number" value={editingOrder.quantity} onChange={(e) => setEditingOrder({ ...editingOrder, quantity: parseInt(e.target.value) || 1 })} /></div>
                <div>
                  <Label>Amount</Label>
                  <Input 
                    type="number" 
                    step="0.01" 
                    value={editingOrder.total_amount} 
                    onChange={(e) => setEditingOrder({ ...editingOrder, total_amount: parseFloat(e.target.value) || 0 })} 
                  />
                </div>
              </div>
              <div>
                <Label>Status</Label>
                <Select value={editingOrder.status} onValueChange={(v) => setEditingOrder({ ...editingOrder, status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="On Delivery">On Delivery</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2 pt-2">
                <Button onClick={handleSaveOrder} className="flex-1">Save</Button>
                <Button variant="outline" onClick={() => setEditingOrder(null)} className="flex-1">Cancel</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div><h1 className="text-2xl md:text-3xl font-bold text-foreground">Admin Dashboard</h1></div>
          <Button variant="destructive" onClick={() => signOut()}><LogOut className="w-4 h-4" />Logout</Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
          <div className="bg-card rounded-xl p-4 md:p-6 shadow-card text-center">
            <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold">{stats.totalOrders}</div>
            <div className="text-muted-foreground text-xs">Total Orders</div>
          </div>
          <div className="bg-card rounded-xl p-4 md:p-6 shadow-card text-center">
            <DollarSign className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold">Tsh {stats.totalRevenue.toLocaleString('en-US')}</div>
            <div className="text-muted-foreground text-xs">Revenue</div>
          </div>
          <div className="bg-card rounded-xl p-4 md:p-6 shadow-card text-center">
            <Package className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold">{stats.totalProducts}</div>
            <div className="text-muted-foreground text-xs">Products</div>
          </div>
          <div className="bg-card rounded-xl p-4 md:p-6 shadow-card text-center">
            <Users className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold">{orders.filter(o => o.status === 'Pending').length}</div>
            <div className="text-muted-foreground text-xs">Pending</div>
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['orders', 'products', 'announcements', 'settings'].map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)} 
              className={`px-4 md:px-6 py-2 md:py-3 rounded-lg font-medium whitespace-nowrap text-sm md:text-base capitalize 
                ${activeTab === tab 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-card text-muted-foreground hover:bg-muted'
                }`
              }
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-4 items-center">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search orders..." 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                  className="pl-9" 
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleDownloadReport('day')}>
                  <Download className="w-4 h-4" />Today
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDownloadReport('week')}>
                  <Download className="w-4 h-4" />Week
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDownloadReport('month')}>
                  <Download className="w-4 h-4" />Month
                </Button>
              </div>
            </div>
            <div className="bg-card rounded-xl shadow-card overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="ocean-gradient text-primary-foreground">
                    <th className="text-left p-3 text-sm">Order ID</th>
                    <th className="text-left p-3 text-sm">Customer</th>
                    <th className="text-left p-3 text-sm">Product</th>
                    <th className="text-left p-3 text-sm">Amount</th>
                    <th className="text-left p-3 text-sm">Status</th>
                    <th className="text-left p-3 text-sm">Date</th>
                    <th className="text-left p-3 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id} className="border-b border-border hover:bg-muted/50">
                      <td className="p-3 text-sm">{order.id.slice(0,8)}...</td>
                      <td className="p-3 text-sm">{order.customer_name}</td>
                      <td className="p-3 text-sm">{order.product_name}</td>
                      <td className="p-3 text-primary font-semibold text-sm">
                        Tsh {order.total_amount.toLocaleString('en-US')}
                      </td>
                      <td className="p-3"><StatusBadge status={order.status.toLowerCase().replace(' ', '-') as any} /></td>
                      <td className="p-3 text-sm">{formatDateTime(order.created_at)}</td>
                      <td className="p-3">
                        <Button size="sm" variant="outline" onClick={() => setEditingOrder(order)}>
                          <Edit className="w-3 h-3" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <form onSubmit={handleAddProduct} className="bg-card rounded-xl p-6 shadow-card space-y-4">
              <h3 className="font-semibold text-lg">Add Product</h3>
              <div><Label>Name</Label><Input value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} required /></div>
              <div><Label>Price (Tsh)</Label><Input type="number" step="0.01" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} required /></div>
              <div><Label>Description</Label><Textarea value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} /></div>
              <div><Label>Image</Label><Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} /></div>
              <Button type="submit" className="w-full" disabled={addProduct.isPending}>
                <Plus className="w-4 h-4" />
                {addProduct.isPending ? 'Adding...' : 'Add Product'}
              </Button>
            </form>
            <div className="lg:col-span-2 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search products..." 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                  className="pl-9" 
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {products.map(p => (
                  <div key={p.id} className="bg-card rounded-xl p-4 shadow-card flex gap-4">
                    <img src={p.image_url || '/placeholder.svg'} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h4 className="font-semibold">{p.name}</h4>
                      <p className="text-primary font-bold">Tsh {p.price.toLocaleString('en-US')}</p>
                    </div>
                    <Button size="sm" variant="destructive" onClick={() => deleteProduct.mutate(p.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'announcements' && (
          <div className="space-y-6">
            <div className="bg-card rounded-xl p-6 shadow-card max-w-md">
              <h3 className="font-semibold text-lg mb-4">Upload Announcement Video</h3>
              <div className="space-y-4">
                <div><Label>Title (optional)</Label><Input value={videoTitle} onChange={(e) => setVideoTitle(e.target.value)} /></div>
                <div><Label>Video File</Label><Input type="file" accept="video/*" onChange={(e) => setVideoFile(e.target.files?.[0] || null)} /></div>
                <Button onClick={handleAddAnnouncement} disabled={!videoFile || addAnnouncement.isPending}>
                  <Video className="w-4 h-4" />
                  {addAnnouncement.isPending ? 'Uploading...' : 'Upload Video'}
                </Button>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {announcements.map(a => (
                <div key={a.id} className="bg-card rounded-xl overflow-hidden shadow-card">
                  <video src={a.video_url} controls className="w-full aspect-video object-cover" />
                  <div className="p-4 flex justify-between items-center">
                    <span className="font-medium">{a.title || 'Untitled'}</span>
                    <Button size="sm" variant="destructive" onClick={() => deleteAnnouncement.mutate(a.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-card rounded-xl p-6 shadow-card max-w-md">
            <h3 className="font-semibold text-lg mb-4">Social Media Links</h3>
            <div className="space-y-4">
              <div><Label>Instagram URL</Label><Input value={socialLinks.instagram} onChange={(e) => setSocialLinksState({ ...socialLinks, instagram: e.target.value })} /></div>
              <div><Label>WhatsApp URL</Label><Input value={socialLinks.whatsapp} onChange={(e) => setSocialLinksState({ ...socialLinks, whatsapp: e.target.value })} /></div>
              <div><Label>TikTok URL</Label><Input value={socialLinks.tiktok} onChange={(e) => setSocialLinksState({ ...socialLinks, tiktok: e.target.value })} /></div>
              <Button onClick={() => updateSocialLinks.mutate(socialLinks)} disabled={updateSocialLinks.isPending}>
                <Settings className="w-4 h-4" />
                {updateSocialLinks.isPending ? 'Saving...' : 'Save Links'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}