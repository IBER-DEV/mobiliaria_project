import React, { useState } from 'react';
import { Product } from '../types/product';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Ruler, 
  Weight, 
  Package, 
  Palette, 
  Shield, 
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const getAvailabilityIcon = (availability: string) => {
    switch (availability) {
      case 'in-stock': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'low-stock': return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'out-of-stock': return <XCircle className="h-5 w-5 text-red-500" />;
      default: return null;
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
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
            <p className="text-sm text-gray-500">Código: {product.code}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 p-6">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative">
              <img
                src={product.images[currentImageIndex]}
                alt={`${product.name} - Vista ${currentImageIndex + 1}`}
                className="w-full h-96 object-cover rounded-lg"
              />
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full shadow-lg transition-all"
                  >
                    <ChevronLeft className="h-5 w-5 text-gray-700" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full shadow-lg transition-all"
                  >
                    <ChevronRight className="h-5 w-5 text-gray-700" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {product.images.length}
                  </div>
                </>
              )}
            </div>
            
            {/* Thumbnail navigation */}
            {product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      currentImageIndex === index ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Vista ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Price and Availability */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <div className="text-3xl font-bold text-blue-600">€{product.price}</div>
                <div className="flex items-center space-x-2">
                  {getAvailabilityIcon(product.availability)}
                  <span className="font-medium">{getAvailabilityText(product.availability)}</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">Stock disponible: {product.stock} unidades</p>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Descripción</h3>
              <p className="text-gray-700">{product.description}</p>
            </div>

            {/* Technical Specifications */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Especificaciones Técnicas</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white border border-gray-200 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Ruler className="h-5 w-5 text-blue-500" />
                    <span className="font-medium text-gray-900">Dimensiones</span>
                  </div>
                  <div className="space-y-1 text-sm text-gray-700">
                    <p>Alto: {product.dimensions.height} {product.dimensions.unit}</p>
                    <p>Ancho: {product.dimensions.width} {product.dimensions.unit}</p>
                    <p>Profundidad: {product.dimensions.depth} {product.dimensions.unit}</p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Weight className="h-5 w-5 text-blue-500" />
                    <span className="font-medium text-gray-900">Peso y Carga</span>
                  </div>
                  <div className="space-y-1 text-sm text-gray-700">
                    <p>Peso: {product.weight} kg</p>
                    <p>Capacidad: {product.loadCapacity} kg</p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Package className="h-5 w-5 text-blue-500" />
                    <span className="font-medium text-gray-900">Materiales</span>
                  </div>
                  <div className="space-y-1 text-sm text-gray-700">
                    {product.materials.map((material, index) => (
                      <p key={index}>• {material}</p>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-gray-200 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Palette className="h-5 w-5 text-blue-500" />
                    <span className="font-medium text-gray-900">Colores</span>
                  </div>
                  <div className="space-y-1 text-sm text-gray-700">
                    {product.availableColors.map((color, index) => (
                      <p key={index}>• {color}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Características</h3>
              <div className="grid gap-2">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Care Instructions */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                <Shield className="h-5 w-5 text-blue-500" />
                <span>Instrucciones de Cuidado</span>
              </h3>
              <div className="bg-blue-50 p-4 rounded-lg">
                <ul className="space-y-2">
                  {product.careInstructions.map((instruction, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-blue-500 font-medium text-sm mt-0.5">•</span>
                      <span className="text-sm text-gray-700">{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition-colors">
                Solicitar Cotización
              </button>
              <button className="px-6 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors">
                Comparar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};