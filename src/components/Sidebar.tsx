import React from 'react';
import { X, Filter } from 'lucide-react';
import { categories, allMaterials } from '../data/products';
import { FilterState } from '../types/product';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, filters, onFiltersChange }) => {
  const updateFilter = (key: keyof FilterState, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleMaterial = (material: string) => {
    const materials = filters.materials.includes(material)
      ? filters.materials.filter(m => m !== material)
      : [...filters.materials, material];
    updateFilter('materials', materials);
  };

  const clearFilters = () => {
    onFiltersChange({
      category: 'all',
      materials: [],
      priceRange: [0, 2000],
      minHeight: 0,
      maxHeight: 300,
      minWidth: 0,
      maxWidth: 300,
      availability: 'all',
      searchTerm: filters.searchTerm
    });
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto
      `}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-900">Filtros</h2>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={clearFilters}
                className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
              >
                Limpiar
              </button>
              <button
                onClick={onClose}
                className="lg:hidden p-1 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Categorías</h3>
            <div className="space-y-2">
              {categories.map(category => (
                <label key={category.id} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={category.id}
                    checked={filters.category === category.id}
                    onChange={(e) => updateFilter('category', e.target.value)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-3 text-sm text-gray-700 flex-1">{category.name}</span>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {category.count}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Materials */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Materiales</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {allMaterials.map(material => (
                <label key={material} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.materials.includes(material)}
                    onChange={() => toggleMaterial(material)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-3 text-sm text-gray-700">{material}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Precio: €{filters.priceRange[0]} - €{filters.priceRange[1]}
            </h3>
            <div className="space-y-3">
              <input
                type="range"
                min="0"
                max="2000"
                value={filters.priceRange[0]}
                onChange={(e) => updateFilter('priceRange', [parseInt(e.target.value), filters.priceRange[1]])}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <input
                type="range"
                min="0"
                max="2000"
                value={filters.priceRange[1]}
                onChange={(e) => updateFilter('priceRange', [filters.priceRange[0], parseInt(e.target.value)])}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>

          {/* Dimensions */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Dimensiones (cm)</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Alto mín.</label>
                <input
                  type="number"
                  value={filters.minHeight}
                  onChange={(e) => updateFilter('minHeight', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Alto máx.</label>
                <input
                  type="number"
                  value={filters.maxHeight}
                  onChange={(e) => updateFilter('maxHeight', parseInt(e.target.value) || 300)}
                  className="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Ancho mín.</label>
                <input
                  type="number"
                  value={filters.minWidth}
                  onChange={(e) => updateFilter('minWidth', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Ancho máx.</label>
                <input
                  type="number"
                  value={filters.maxWidth}
                  onChange={(e) => updateFilter('maxWidth', parseInt(e.target.value) || 300)}
                  className="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Availability */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Disponibilidad</h3>
            <div className="space-y-2">
              {[
                { value: 'all', label: 'Todos' },
                { value: 'in-stock', label: 'En stock' },
                { value: 'low-stock', label: 'Stock bajo' },
                { value: 'out-of-stock', label: 'Sin stock' }
              ].map(option => (
                <label key={option.value} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="availability"
                    value={option.value}
                    checked={filters.availability === option.value}
                    onChange={(e) => updateFilter('availability', e.target.value)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-3 text-sm text-gray-700">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};