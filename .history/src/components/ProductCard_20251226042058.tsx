import { ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
  onOrder: (product: Product) => void;
  index: number;
}

export function ProductCard({ product, onOrder, index }: ProductCardProps) {
  return (
    <div 
      className="bg-card rounded-xl overflow-hidden card-hover"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="h-56 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center relative overflow-hidden group">
        <div className="absolute inset-0 ocean-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
        <img 
          src={product.image_url || '/placeholder.svg'} 
          alt={product.name}
          className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-foreground">{product.name}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">Tssh {product.price.toFixed(2)}</span>
          <Button onClick={() => onOrder(product)} size="sm">
            <ShoppingCart className="w-4 h-4" />
            Order Now
          </Button>
        </div>
      </div>
    </div>
  );
}
