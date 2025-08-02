import { useState, useMemo } from 'react';
import { FilterState } from '../types/product';
import { products } from '../data/products';

const initialFilters: FilterState = {
  category: 'all',
  materials: [],
  priceRange: [0, 2000],
  minHeight: 0,
  maxHeight: 300,
  minWidth: 0,
  maxWidth: 300,
  availability: 'all',
  searchTerm: ''
};

export const useProducts = () => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const allFilteredProducts = useMemo(() => {
    const filtered = products.filter(product => {
      // Category filter
      if (filters.category !== 'all' && product.category !== filters.category) {
        return false;
      }

      // Materials filter
      if (filters.materials.length > 0) {
        const hasMatchingMaterial = filters.materials.some(material =>
          product.materials.some(productMaterial =>
            productMaterial.toLowerCase().includes(material.toLowerCase())
          )
        );
        if (!hasMatchingMaterial) return false;
      }

      // Price range filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }

      // Dimensions filter
      if (product.dimensions.height < filters.minHeight || product.dimensions.height > filters.maxHeight) {
        return false;
      }
      if (product.dimensions.width < filters.minWidth || product.dimensions.width > filters.maxWidth) {
        return false;
      }

      // Availability filter
      if (filters.availability !== 'all' && product.availability !== filters.availability) {
        return false;
      }

      // Search term filter
      if (filters.searchTerm) {
        const searchLower = filters.searchTerm.toLowerCase();
        const matchesSearch = 
          product.name.toLowerCase().includes(searchLower) ||
          product.code.toLowerCase().includes(searchLower) ||
          product.materials.some(material => material.toLowerCase().includes(searchLower)) ||
          product.description.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      return true;
    });
    
    // Sort by ID descending to show newest first
    return filtered.sort((a, b) => parseInt(b.id) - parseInt(a.id));
  }, [filters]);

  // Show only 6 most recent products initially, or all if search has been performed
  const displayedProducts = useMemo(() => {
    if (!hasSearched && !showAllProducts) {
      return allFilteredProducts.slice(0, 6);
    }
    return allFilteredProducts;
  }, [allFilteredProducts, hasSearched, showAllProducts]);

  const hasActiveFilters = useMemo(() => {
    return filters.category !== 'all' ||
           filters.materials.length > 0 ||
           filters.priceRange[0] !== 0 ||
           filters.priceRange[1] !== 2000 ||
           filters.minHeight !== 0 ||
           filters.maxHeight !== 300 ||
           filters.minWidth !== 0 ||
           filters.maxWidth !== 300 ||
           filters.availability !== 'all' ||
           filters.searchTerm !== '';
  }, [filters]);
  const updateFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
    setHasSearched(true);
    setShowAllProducts(false);
  };

  const updateSearchTerm = (searchTerm: string) => {
    setFilters(prev => ({ ...prev, searchTerm }));
    if (searchTerm.trim()) {
      setHasSearched(true);
    }
  };

  const performSearch = () => {
    setHasSearched(true);
    setShowAllProducts(false);
  };

  const showAllProductsHandler = () => {
    setShowAllProducts(true);
    setHasSearched(true);
  };

  const resetToInitial = () => {
    setFilters(initialFilters);
    setHasSearched(false);
    setShowAllProducts(false);
  };

  return {
    products: displayedProducts,
    filters,
    updateFilters,
    updateSearchTerm,
    performSearch,
    showAllProducts: showAllProductsHandler,
    resetToInitial,
    totalProducts: products.length,
    filteredCount: allFilteredProducts.length,
    displayedCount: displayedProducts.length,
    hasActiveFilters,
    hasSearched,
    canShowMore: !hasSearched && !showAllProducts && allFilteredProducts.length > 6
  };
};