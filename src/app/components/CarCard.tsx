import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, GitCompare, Calendar, Gauge, Fuel, Settings } from 'lucide-react';
import type { Car } from '../types/car';
import { useCar } from '../contexts/CarContext';
import { useLanguage } from '../contexts/LanguageContext';

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  const { isFavorite, toggleFavorite, isInComparison, toggleComparison } = useCar();
  const { t } = useLanguage();
  
  const isFav = isFavorite(car.id);
  const isCompared = isInComparison(car.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleFavorite(car.id);
  };

  const handleComparisonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleComparison(car.id);
  };

  return (
    <Link
      to={`/car/${car.id}`}
      className="group block bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img
          src={car.images[0]}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {car.isTop && (
            <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg">
              {t('car.top')}
            </span>
          )}
          {car.condition === 'new' && (
            <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full shadow-lg">
              {t('condition.new')}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={handleFavoriteClick}
            className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
              isFav
                ? 'bg-red-500 text-white'
                : 'bg-white/80 text-gray-700 hover:bg-red-500 hover:text-white'
            }`}
            aria-label="Add to favorites"
          >
            <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={handleComparisonClick}
            className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
              isCompared
                ? 'bg-blue-500 text-white'
                : 'bg-white/80 text-gray-700 hover:bg-blue-500 hover:text-white'
            }`}
            aria-label="Add to comparison"
          >
            <GitCompare className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title & Price */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
            {car.brand} {car.model}
          </h3>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            ${car.price.toLocaleString()}
          </p>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{car.year}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="w-4 h-4" />
            <span>{car.mileage.toLocaleString()} {t('misc.km')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="w-4 h-4" />
            <span>{t(`fuelType.${car.fuelType}`)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Settings className="w-4 h-4" />
            <span>{t(`transmission.${car.transmission}`)}</span>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>{t(`bodyType.${car.bodyType}`)}</span>
          <span>{car.horsepower} {t('misc.hp')}</span>
        </div>
      </div>
    </Link>
  );
}
