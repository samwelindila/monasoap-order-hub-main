import { useState } from 'react';
import { Phone, Droplets, Menu, X, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '@/hooks/useAuth';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

export function Header({ currentPage, onNavigate, onLoginClick, onRegisterClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    onNavigate('home');
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'order', label: 'Place Order' },
    ...(user && !isAdmin ? [{ id: 'dashboard', label: 'My Dashboard' }] : []),
    ...(isAdmin ? [{ id: 'admin', label: 'Admin' }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 bg-card shadow-card">
      <div className="ocean-gradient text-primary-foreground py-2">
        <div className="container flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span>Call us: +255 613 374 380</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            {user ? (
              <>
                <span>Welcome, {user.email?.split('@')[0]}!</span>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleLogout}
                  className="text-primary-foreground hover:bg-primary-foreground/10 h-7"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={onLoginClick} className="text-primary-foreground hover:bg-primary-foreground/10 h-7">Login</Button>
                <Button variant="secondary" size="sm" onClick={onRegisterClick} className="h-7">Register</Button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        <nav className="flex justify-between items-center py-4">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-3 text-xl font-bold text-primary transition-transform hover:scale-105">
            <Droplets className="w-8 h-8" />
            <span>MonaSoap</span>
          </button>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative font-medium transition-colors py-2 ${currentPage === item.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {item.label}
                {currentPage === item.id && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />}
              </button>
            ))}
          </div>

          <button className="lg:hidden p-2 text-primary" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 animate-slide-up">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { onNavigate(item.id); setMobileMenuOpen(false); }}
                  className={`px-4 py-3 rounded-lg text-left font-medium transition-colors ${currentPage === item.id ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                >
                  {item.label}
                </button>
              ))}
              <hr className="my-2 border-border" />
              {user ? (
                <Button variant="destructive" onClick={handleLogout} className="justify-start"><LogOut className="w-4 h-4" />Logout</Button>
              ) : (
                <div className="flex gap-2">
                  <Button variant="outline" onClick={onLoginClick} className="flex-1">Login</Button>
                  <Button onClick={onRegisterClick} className="flex-1">Register</Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
