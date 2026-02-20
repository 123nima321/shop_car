import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { CarFilters } from '../components/CarFilters';
import { CarCard } from '../components/CarCard';
import { useLanguage } from '../contexts/LanguageContext';
import { mockCars } from '../data/cars';
import type { CarFilters as Filters, SortOption } from '../types/car';

export function CatalogPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [filters, setFilters] = useState<Filters>(() => {
    const initialFilters: Filters = {};
    
    // Read filters from URL params
    const bodyType = searchParams.get('bodyType');
    if (bodyType) initialFilters.bodyTypes = [bodyType];
    
    const condition = searchParams.get('condition');
    if (condition) initialFilters.conditions = [condition];
    
    return initialFilters;
  });

  // Filter and sort cars
  const filteredCars = useMemo(() => {
    let result = [...mockCars];

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(car =>
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query) ||
        `${car.brand} ${car.model}`.toLowerCase().includes(query)
      );
    }

    // Filters
    if (filters.brands?.length) {
      result = result.filter(car => filters.brands!.includes(car.brand));
    }
    if (filters.bodyTypes?.length) {
      result = result.filter(car => filters.bodyTypes!.includes(car.bodyType));
    }
    if (filters.fuelTypes?.length) {
      result = result.filter(car => filters.fuelTypes!.includes(car.fuelType));
    }
    if (filters.transmissions?.length) {
      result = result.filter(car => filters.transmissions!.includes(car.transmission));
    }
    if (filters.conditions?.length) {
      result = result.filter(car => filters.conditions!.includes(car.condition));
    }
    if (filters.priceMin !== undefined) {
      result = result.filter(car => car.price >= filters.priceMin!);
    }
    if (filters.priceMax !== undefined) {
      result = result.filter(car => car.price <= filters.priceMax!);
    }
    if (filters.yearMin !== undefined) {
      result = result.filter(car => car.year >= filters.yearMin!);
    }
    if (filters.yearMax !== undefined) {
      result = result.filter(car => car.year <= filters.yearMax!);
    }
    if (filters.mileageMax !== undefined) {
      result = result.filter(car => car.mileage <= filters.mileageMax!);
    }
    if (filters.horsepowerMin !== undefined) {
      result = result.filter(car => car.horsepower >= filters.horsepowerMin!);
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'year-desc':
        result.sort((a, b) => b.year - a.year);
        break;
      case 'year-asc':
        result.sort((a, b) => a.year - b.year);
        break;
      case 'mileage-asc':
        result.sort((a, b) => a.mileage - b.mileage);
        break;
      case 'mileage-desc':
        result.sort((a, b) => b.mileage - a.mileage);
        break;
      case 'popular':
        result.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
    }

    return result;
  }, [mockCars, searchQuery, filters, sortBy]);

  const clearFilters = () => {
    setFilters({});
    setSearchQuery('');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {t('nav.catalog')}
          </h1>
          
          {/* Search Bar */}
          <div className="mb-4">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span>{t('filters.title')}</span>
            </button>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <label className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                {t('sort.title')}:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="flex-1 sm:flex-none px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="popular">{t('sort.popular')}</option>
                <option value="price-asc">{t('sort.priceAsc')}</option>
                <option value="price-desc">{t('sort.priceDesc')}</option>
                <option value="year-desc">{t('sort.yearDesc')}</option>
                <option value="year-asc">{t('sort.yearAsc')}</option>
                <option value="mileage-asc">{t('sort.mileageAsc')}</option>
                <option value="mileage-desc">{t('sort.mileageDesc')}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <CarFilters
                  filters={filters}
                  onFiltersChange={setFilters}
                  onClear={clearFilters}
                />
              </div>
            </div>
          )}

          {/* Cars Grid */}
          <div className={showFilters ? 'lg:col-span-3' : 'lg:col-span-4'}>
            {/* Results Count */}
            <div className="mb-6 text-gray-600 dark:text-gray-400">
              {filteredCars.length} {t('misc.results')}
            </div>

            {/* Cars */}
            {filteredCars.length > 0 ? (
              <div className={`grid grid-cols-1 ${showFilters ? 'md:grid-cols-2 xl:grid-cols-3' : 'md:grid-cols-3 xl:grid-cols-4'} gap-6`}>
                {filteredCars.map(car => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                  {t('page.catalog.noCars')}
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {t('filters.clear')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}