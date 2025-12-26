import { ShoppingCart, ZoomIn } from 'lucide-react';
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
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-gray-700 card-hover"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image Container - Made larger and more prominent */}
      <div className="h-72 md:h-80 bg-gradient-to-br from-blue-50 to-blue-100/30 dark:from-gray-900 dark:to-blue-900/10 flex items-center justify-center relative overflow-hidden group">
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Image with enhanced styling */}
        <div className="relative w-full h-full flex items-center justify-center p-6">
          <img 
            src={product.image_url || '/placeholder.svg'} 
            alt={product.name}
            className="max-h-full max-w-full object-contain transition-all duration-700 group-hover:scale-105"
            style={{ 
              maxHeight: '280px',
              maxWidth: '280px',
              objectFit: 'contain'
            }}
          />
          
          {/* Zoom indicator on hover */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
              <ZoomIn className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          
          {/* Product badge */}
          <div className="absolute bottom-4 left-4">
            <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full shadow-md">
              MonaSoap
            </span>
          </div>
        </div>
        
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>
      
      {/* Product Info */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {product.name}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
          {/* Price with enhanced styling */}
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 dark:text-gray-400 mb-1">Bei</span>
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              Tsh {product.price.toLocaleString('en-US')}
            </span>
          </div>
          
          {/* Order button with improved styling */}
          <Button 
            onClick={() => onOrder(product)} 
            size="sm"
            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-md hover:shadow-lg transition-all duration-300 group/btn"
          >
            <ShoppingCart className="w-4 h-4 mr-2 transition-transform group-hover/btn:scale-110" />
            Agiza Sasa
          </Button>
        </div>
        
        {/* Additional info */}
        <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            Inapatikana
          </span>
          <span>Bure ya Usafiri*</span>
        </div>
      </div>
    </div>
  );
}