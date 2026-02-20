import React from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { CarFilters as Filters } from '../types/car';

interface CarFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onClear: () => void;
}

const brands = ['BMW', 'Mercedes-Benz', 'Toyota', 'Tesla', 'Audi', 'Porsche', 'Ford', 'Honda', 'Volkswagen', 'Hyundai', 'Mazda', 'Nissan'];
const bodyTypes = ['sedan', 'suv', 'hatchback', 'coupe', 'pickup', 'wagon', 'minivan', 'convertible'];
const fuelTypes = ['gasoline', 'diesel', 'hybrid', 'electric'];
const transmissions = ['manual', 'automatic', 'cvt', 'dct'];
const conditions = ['new', 'used'];

export function CarFilters({ filters, onFiltersChange, onClear }: CarFiltersProps) {
  const { t } = useLanguage();

  const updateFilter = (key: keyof Filters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleArrayFilter = (key: 'brands' | 'bodyTypes' | 'fuelTypes' | 'transmissions' | 'conditions', value: string) => {
    const current = filters[key] || [];
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    updateFilter(key, updated);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          {t('filters.title')}
        </h2>
        <button
          onClick={onClear}
          className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <X className="w-4 h-4" />
          {t('filters.clear')}
        </button>
      </div>

      <div className="space-y-6">
        {/* Brand */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            {t('filters.brand')}
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map(brand => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.brands?.includes(brand)}
                  onChange={() => toggleArrayFilter('brands', brand)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">{brand}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Body Type */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            {t('filters.bodyType')}
          </h3>
          <div className="space-y-2">
            {bodyTypes.map(type => (
              <label key={type} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.bodyTypes?.includes(type)}
                  onChange={() => toggleArrayFilter('bodyTypes', type)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {t(`bodyType.${type}`)}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Fuel Type */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            {t('filters.fuelType')}
          </h3>
          <div className="space-y-2">
            {fuelTypes.map(type => (
              <label key={type} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.fuelTypes?.includes(type)}
                  onChange={() => toggleArrayFilter('fuelTypes', type)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {t(`fuelType.${type}`)}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Transmission */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            {t('filters.transmission')}
          </h3>
          <div className="space-y-2">
            {transmissions.map(trans => (
              <label key={trans} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.transmissions?.includes(trans)}
                  onChange={() => toggleArrayFilter('transmissions', trans)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {t(`transmission.${trans}`)}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Condition */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            {t('filters.condition')}
          </h3>
          <div className="space-y-2">
            {conditions.map(cond => (
              <label key={cond} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.conditions?.includes(cond)}
                  onChange={() => toggleArrayFilter('conditions', cond)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {t(`condition.${cond}`)}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            {t('filters.price')}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              placeholder="Min"
              value={filters.priceMin || ''}
              onChange={(e) => updateFilter('priceMin', e.target.value ? Number(e.target.value) : undefined)}
              className="px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.priceMax || ''}
              onChange={(e) => updateFilter('priceMax', e.target.value ? Number(e.target.value) : undefined)}
              className="px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white"
            />
          </div>
        </div>

        {/* Year Range */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            {t('filters.year')}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              placeholder="Min"
              value={filters.yearMin || ''}
              onChange={(e) => updateFilter('yearMin', e.target.value ? Number(e.target.value) : undefined)}
              className="px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.yearMax || ''}
              onChange={(e) => updateFilter('yearMax', e.target.value ? Number(e.target.value) : undefined)}
              className="px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white"
            />
          </div>
        </div>

        {/* Mileage */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            {t('filters.mileage')} ({t('misc.km')})
          </h3>
          <input
            type="number"
            placeholder="Max"
            value={filters.mileageMax || ''}
            onChange={(e) => updateFilter('mileageMax', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white"
          />
        </div>

        {/* Horsepower */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            {t('filters.horsepower')}
          </h3>
          <input
            type="number"
            placeholder="Min"
            value={filters.horsepowerMin || ''}
            onChange={(e) => updateFilter('horsepowerMin', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white"
          />
        </div>
      </div>
    </div>
  );
}
