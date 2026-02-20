import React from 'react';
import { Package, CheckCircle, XCircle } from 'lucide-react';
import type { Part } from '../data/parts';
import { useLanguage } from '../contexts/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PartCardProps {
  part: Part;
}

export function PartCard({ part }: PartCardProps) {
  const { t } = useLanguage();

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-700">
        <ImageWithFallback
          src={part.image}
          alt={part.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Stock Badge */}
        <div className="absolute top-3 right-3">
          {part.inStock ? (
            <span className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full shadow-lg">
              <CheckCircle className="w-3 h-3" />
              {t('parts.inStock')}
            </span>
          ) : (
            <span className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-lg">
              <XCircle className="w-3 h-3" />
              {t('parts.outOfStock')}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category & Brand */}
        <div className="flex items-center gap-2 mb-2 text-sm text-gray-600 dark:text-gray-400">
          <Package className="w-4 h-4" />
          <span>{t(`parts.category.${part.category}`)}</span>
          <span className="text-gray-400">•</span>
          <span className="font-medium text-blue-600 dark:text-blue-400">{part.brand}</span>
        </div>

        {/* Title & Price */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-2">
            {part.name}
          </h3>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            ${part.price}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {part.description}
        </p>

        {/* Part Number */}
        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {t('parts.category.body')}: <span className="font-mono">{part.partNumber}</span>
          </p>
        </div>

        {/* Compatibility */}
        {part.compatibility.length > 0 && (
          <div className="mt-2">
            <div className="flex flex-wrap gap-1">
              {part.compatibility.slice(0, 3).map((brand, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs text-gray-700 dark:text-gray-300 rounded"
                >
                  {brand}
                </span>
              ))}
              {part.compatibility.length > 3 && (
                <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                  +{part.compatibility.length - 3}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}