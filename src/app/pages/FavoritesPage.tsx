import React from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCar } from '../contexts/CarContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockCars } from '../data/cars';
import { CarCard } from '../components/CarCard';

export function FavoritesPage() {
  const { favorites } = useCar();
  const { t } = useLanguage();

  const favoriteCars = mockCars.filter(car => favorites.includes(car.id));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-red-500" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {t('page.favorites.title')}
          </h1>
        </div>

        {favoriteCars.length > 0 ? (
          <>
            <div className="mb-6 text-gray-600 dark:text-gray-400">
              {favoriteCars.length} {t('misc.results')}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favoriteCars.map(car => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <Heart className="w-20 h-20 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
              {t('page.favorites.empty')}
            </p>
            <Link
              to="/catalog"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t('nav.catalog')}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
