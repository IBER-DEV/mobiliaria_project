import React from 'react';
import { Product } from '../types/product';
import { Package, Ruler, Weight, Palette, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'in-stock': return 'bg-green-100 text-green-800';
      case 'low-stock': return 'bg-yellow-100 text-yellow-800';
      case 'out-of-stock': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAvailabilityText = (availability: string) => {
    switch (availability) {
      case 'in-stock': return 'En stock';
      case 'low-stock': return 'Stock bajo';
      case 'out-of-stock': return 'Sin stock';
      default: return availability;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getAvailabilityColor(product.availability)}`}>
            {getAvailabilityText(product.availability)}
          </span>
        </div>
        <div className="absolute top-3 left-3">
          <span className="bg-blue-600 text-white px-2 py-1 text-xs font-medium rounded">
            {product.code}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
          <div className="text-right ml-3">
            <p className="text-2xl font-bold text-blue-600">€{product.price}</p>
            <p className="text-xs text-gray-500">Stock: {product.stock}</p>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>

        {/* Quick specs */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Ruler className="h-4 w-4 mr-2 text-gray-400" />
            <span>{product.dimensions.height} × {product.dimensions.width} × {product.dimensions.depth} {product.dimensions.unit}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Weight className="h-4 w-4 mr-2 text-gray-400" />
            <span>{product.weight} kg • Carga: {product.loadCapacity} kg</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Package className="h-4 w-4 mr-2 text-gray-400" />
            <span className="line-clamp-1">{product.materials.join(', ')}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Palette className="h-4 w-4 mr-2 text-gray-400" />
            <span className="line-clamp-1">{product.availableColors.join(', ')}</span>
          </div>
        </div>

        {/* Features */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {product.features.slice(0, 2).map((feature, index) => (
              <span key={index} className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                {feature}
              </span>
            ))}
            {product.features.length > 2 && (
              <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                +{product.features.length - 2} más
              </span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onViewDetails(product)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <Eye className="h-4 w-4" />
          <span>Ver detalles</span>
        </button>
      </div>
    </div>
  );
};