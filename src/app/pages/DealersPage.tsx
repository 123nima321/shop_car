import React from 'react';
import { Store, Award, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { CarCard } from '../components/CarCard';
import { mockCars } from '../data/cars';

export function DealersPage() {
  const { t } = useLanguage();

  // Show all cars on dealers page
  const dealerCars = mockCars;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <Store className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('dealers.title')}
            </h1>
            <p className="text-xl text-blue-100">
              {t('dealers.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-8 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{t('dealers.certified')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">100% {t('dealers.officialDealer')}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{t('dealers.warranty')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('home.feature2.desc')}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                <Store className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{t('condition.new')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('home.feature3.desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cars Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              {t('page.catalog.found')}: <span className="font-bold text-gray-900 dark:text-white">{dealerCars.length}</span> {t('misc.results')}
            </p>
          </div>

          {dealerCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {dealerCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Store className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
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