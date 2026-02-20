import React, { useState } from 'react';
import { Settings, Filter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PartCard } from '../components/PartCard';
import { mockParts, type PartCategory } from '../data/parts';

export function PartsPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<PartCategory | ''>('');
  const [searchTerm, setSearchTerm] = useState('');

  const categories: (PartCategory | '')[] = ['', 'engine', 'transmission', 'suspension', 'brakes', 'electronics', 'interior', 'wheels', 'body'];

  const filteredParts = mockParts.filter((part) => {
    const matchesCategory = selectedCategory === '' || part.category === selectedCategory;
    const matchesSearch =
      searchTerm === '' ||
      part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      part.brand.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <Settings className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('parts.title')}
            </h1>
            <p className="text-xl text-blue-100">
              {t('home.feature1.desc')}
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <input
                type="text"
                placeholder={t('search.placeholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="md:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as PartCategory | '')}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">{t('parts.allCategories')}</option>
                {categories.slice(1).map((category) => (
                  <option key={category} value={category}>
                    {t(`parts.category.${category}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Pills */}
      <section className="py-6 bg-gray-100 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category || 'all'}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {category === '' ? t('parts.allCategories') : t(`parts.category.${category}`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Parts Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              {t('page.catalog.found')}: <span className="font-bold text-gray-900 dark:text-white">{filteredParts.length}</span> {t('misc.results')}
            </p>
          </div>

          {filteredParts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredParts.map((part) => (
                <PartCard key={part.id} part={part} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Settings className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {t('page.catalog.noCars')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {t('page.catalog.tryFilters')}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}