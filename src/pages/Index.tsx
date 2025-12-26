import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HomePage } from './HomePage';
import { AuthPage } from './AuthPage';
import { OrderPage } from './OrderPage';
import { DashboardPage } from './DashboardPage';
import { AdminPage } from './AdminPage';
import { useAuth } from '@/hooks/useAuth';
import { Product } from '@/hooks/useProducts';

const Index = () => {
  const { user, isAdmin, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Redirect admin to admin page on login
  useEffect(() => {
    if (isAdmin && currentPage !== 'admin') {
      setCurrentPage('admin');
    }
  }, [isAdmin]);

  // Redirect authenticated users away from auth page
  useEffect(() => {
    if (user && currentPage === 'auth') {
      setCurrentPage('home');
    }
  }, [user, currentPage]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderProduct = (product: Product) => {
    setSelectedProduct(product);
    handleNavigate('order');
  };

  const handleLoginClick = () => {
    setAuthMode('login');
    handleNavigate('auth');
  };

  const handleRegisterClick = () => {
    setAuthMode('register');
    handleNavigate('auth');
  };

  const handleAuthSuccess = () => {
    if (isAdmin) {
      handleNavigate('admin');
    } else {
      handleNavigate('dashboard');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
      case 'products':
        return <HomePage onNavigate={handleNavigate} onOrderProduct={handleOrderProduct} />;
      case 'auth':
        return (
          <AuthPage 
            mode={authMode} 
            onModeChange={setAuthMode} 
            onSuccess={handleAuthSuccess} 
          />
        );
      case 'order':
        return (
          <OrderPage 
            selectedProduct={selectedProduct} 
            onNavigate={handleNavigate}
            onLoginClick={handleLoginClick}
          />
        );
      case 'dashboard':
        return (
          <DashboardPage 
            onNavigate={handleNavigate}
            onLoginClick={handleLoginClick}
          />
        );
      case 'admin':
        return <AdminPage />;
      default:
        return <HomePage onNavigate={handleNavigate} onOrderProduct={handleOrderProduct} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header 
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLoginClick={handleLoginClick}
        onRegisterClick={handleRegisterClick}
      />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
