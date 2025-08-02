import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ProductCard } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { useProducts } from './hooks/useProducts';
import { Product } from './types/product';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { 
    products, 
    filters, 
    updateFilters, 
    updateSearchTerm, 
    performSearch,
    showAllProducts,
    resetToInitial,
    filteredCount, 
    displayedCount,
    totalProducts,
    hasActiveFilters,
    hasSearched,
    canShowMore
  } = useProducts();

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseDetails = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        searchTerm={filters.searchTerm}
        onSearchChange={updateSearchTerm}
        onSearch={performSearch}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex max-w-7xl mx-auto">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          filters={filters}
          onFiltersChange={updateFilters}
        />

        <main className="flex-1 p-4 lg:p-6">
          {/* Results Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Catálogo de Productos
                </h2>
                <p className="text-gray-600 mt-1">
                  {!hasSearched && !hasActiveFilters ? (
                    <>Mostrando los {displayedCount} productos más recientes de {totalProducts} total</>
                  ) : (
                    <>Mostrando {displayedCount} de {filteredCount} productos encontrados</>
                  )}
                  {filters.category !== 'all' && (
                    <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {filters.category}
                    </span>
                  )}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {hasActiveFilters && (
                  <button
                    onClick={resetToInitial}
                    className="hidden sm:block px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg font-medium transition-colors"
                  >
                    Ver todos
                  </button>
                )}
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Filtros
                </button>
              </div>
            </div>
            
            {/* Active Filters */}
            {(filters.materials.length > 0 || filters.searchTerm || filters.availability !== 'all') && (
              <div className="mt-3 flex flex-wrap gap-2">
                {filters.searchTerm && (
                  <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                    Búsqueda: "{filters.searchTerm}"
                  </span>
                )}
                {filters.materials.map(material => (
                  <span key={material} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {material}
                  </span>
                ))}
                {filters.availability !== 'all' && (
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    {filters.availability === 'in-stock' ? 'En stock' : 
                     filters.availability === 'low-stock' ? 'Stock bajo' : 'Sin stock'}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Products Grid */}
          {products.length === 0 ? (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron productos</h3>
                <p className="text-gray-600">
                  Intenta ajustar los filtros o la búsqueda para encontrar productos que coincidan con tus criterios.
                </p>
                <button
                  onClick={resetToInitial}
                  className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Ver todos los productos
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
              
              {/* Load More Button */}
              {canShowMore && (
                <div className="text-center mt-8">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-4">
                    <h3 className="text-lg font-medium text-blue-900 mb-2">
                      ¿Buscas algo específico?
                    </h3>
                    <p className="text-blue-700 mb-4">
                      Usa los filtros o la búsqueda para encontrar exactamente lo que necesitas, o explora todos nuestros {totalProducts} productos.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <button
                        onClick={() => setSidebarOpen(true)}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                      >
                        Usar Filtros
                      </button>
                      <button
                        onClick={showAllProducts}
                        className="bg-white text-blue-600 border border-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                      >
                        Ver Todos los Productos
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={handleCloseDetails}
        />
      )}
    </div>
  );
}

export default App;