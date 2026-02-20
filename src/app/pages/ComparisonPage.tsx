import React from 'react';
import { GitCompare, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCar } from '../contexts/CarContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockCars } from '../data/cars';

export function ComparisonPage() {
  const { comparison, removeFromComparison, clearComparison } = useCar();
  const { t } = useLanguage();

  const comparisonCars = mockCars.filter(car => comparison.includes(car.id));

  const specs = [
    { key: 'price', label: t('car.price'), format: (val: number) => `$${val.toLocaleString()}` },
    { key: 'year', label: t('car.year'), format: (val: number) => val.toString() },
    { key: 'mileage', label: t('car.mileage'), format: (val: number) => `${val.toLocaleString()} ${t('misc.km')}` },
    { key: 'bodyType', label: t('car.bodyType'), format: (val: string) => t(`bodyType.${val}`) },
    { key: 'fuelType', label: t('car.fuelType'), format: (val: string) => t(`fuelType.${val}`) },
    { key: 'transmission', label: t('car.transmission'), format: (val: string) => t(`transmission.${val}`) },
    { key: 'drivetrain', label: t('car.drivetrain'), format: (val: string) => t(`drivetrain.${val}`).toUpperCase() },
    { key: 'horsepower', label: t('car.horsepower'), format: (val: number) => `${val} ${t('misc.hp')}` },
    { key: 'engineVolume', label: t('car.engine'), format: (val: number) => `${val}${t('misc.liter')}` },
    { key: 'fuelConsumption', label: t('car.fuelConsumption'), format: (val: number) => `${val} L/100${t('misc.km')}` },
    { key: 'color', label: t('car.color'), format: (val: string) => val },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <GitCompare className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {t('page.comparison.title')}
            </h1>
          </div>
          {comparisonCars.length > 0 && (
            <button
              onClick={clearComparison}
              className="px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              {t('page.comparison.clearAll')}
            </button>
          )}
        </div>

        {comparisonCars.length > 0 ? (
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-700">
                      <th className="sticky left-0 bg-gray-50 dark:bg-gray-700 px-6 py-4 text-left font-semibold text-gray-900 dark:text-white">
                        {t('car.specifications')}
                      </th>
                      {comparisonCars.map(car => (
                        <th key={car.id} className="px-6 py-4 min-w-[280px]">
                          <div className="relative">
                            <button
                              onClick={() => removeFromComparison(car.id)}
                              className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                              aria-label="Remove from comparison"
                            >
                              <X className="w-4 h-4" />
                            </button>
                            <div className="aspect-[4/3] rounded-lg overflow-hidden mb-3">
                              <img
                                src={car.images[0]}
                                alt={`${car.brand} ${car.model}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <Link
                              to={`/car/${car.id}`}
                              className="font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                            >
                              {car.brand} {car.model}
                            </Link>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {specs.map((spec, index) => (
                      <tr
                        key={spec.key}
                        className={index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-700/50' : ''}
                      >
                        <td className="sticky left-0 bg-inherit px-6 py-4 font-semibold text-gray-900 dark:text-white">
                          {spec.label}
                        </td>
                        {comparisonCars.map(car => (
                          <td key={car.id} className="px-6 py-4 text-gray-700 dark:text-gray-300">
                            {spec.format((car as any)[spec.key])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <GitCompare className="w-20 h-20 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
              {t('page.comparison.empty')}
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
