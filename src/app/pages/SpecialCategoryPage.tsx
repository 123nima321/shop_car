import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Truck, ArrowLeft, MapPin, Phone, Calendar, Gauge } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockTrucks, specialCategories, type SpecialCategory } from '../data/special';

export function SpecialCategoryPage() {
  const { category } = useParams<{ category: string }>();
  const { t } = useLanguage();

  const categoryInfo = specialCategories.find(c => c.id === category);

  if (!categoryInfo) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {t('page.catalog.noCars')}
          </h1>
          <Link
            to="/special"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            {t('action.backToCatalog')}
          </Link>
        </div>
      </div>
    );
  }

  // For now, we'll use trucks data for all categories
  // In a real app, each category would have its own data
  const items = mockTrucks.filter(item => item.category === category);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <Link
            to="/special"
            className="inline-flex items-center gap-2 mb-6 text-blue-100 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{t('action.backToCatalog')}</span>
          </Link>
          
          <div className="max-w-3xl">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <Truck className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t(`special.category.${category}`)}
            </h1>
            <p className="text-xl text-blue-100">
              {categoryInfo.count} {t('special.itemsAvailable')}
            </p>
          </div>
        </div>
      </section>

      {/* Items Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-gray-100 dark:bg-gray-700">
                    <img
                      src={item.image}
                      alt={`${item.brand} ${item.model}`}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Condition Badge */}
                    {item.condition === 'new' && (
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full shadow-lg">
                          {t('condition.new')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    {/* Title & Price */}
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {item.brand} {item.model}
                      </h3>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        ${item.price.toLocaleString()}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {item.description}
                    </p>

                    {/* Specs */}
                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                      <div className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                        <Calendar className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{item.year}</div>
                          <div className="text-xs">{t('car.year')}</div>
                        </div>
                      </div>
                      
                      {item.specifications.power && (
                        <div className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                          <Gauge className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">{item.specifications.power}</div>
                            <div className="text-xs">{t('car.horsepower')}</div>
                          </div>
                        </div>
                      )}
                      
                      {item.specifications.capacity && (
                        <div className="col-span-2 flex items-start gap-2 text-gray-600 dark:text-gray-400">
                          <Truck className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">{item.specifications.capacity}</div>
                            <div className="text-xs">{t('filters.bodyType')}</div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Seller Info */}
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <MapPin className="w-4 h-4 flex-shrink-0" />
                        <span>{item.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Phone className="w-4 h-4 flex-shrink-0" />
                        <a 
                          href={`tel:${item.sellerPhone}`}
                          className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                          {item.sellerPhone}
                        </a>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {item.sellerName}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Truck className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {t('page.catalog.noCars')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {t('page.catalog.tryFilters')}
              </p>
              <Link
                to="/special"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                {t('action.backToCatalog')}
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
