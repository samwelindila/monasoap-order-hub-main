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
      className="bg-card rounded-xl overflow-hidden card-hover flex flex-col"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="h-72 md:h-80 flex items-center justify-center relative overflow-hidden group bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="absolute inset-0 ocean-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
        <img 
          src={product.image_url || '/placeholder.svg'} 
          alt={product.name}
          className="max-h-full max-w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          style={{ 
            maxHeight: '280px',
            maxWidth: '280px'
          }}
        />
      </div>
      <div className="p-6 flex-grow">
        <h3 className="text-xl font-semibold mb-2 text-foreground">{product.name}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-bold text-primary">Tsh {product.price.toFixed(2)}</span>
          <Button onClick={() => onOrder(product)} size="sm">
            <ShoppingCart className="w-4 h-4" />
            Order Now
          </Button>
        </div>
      </div>
    </div>
  );
}