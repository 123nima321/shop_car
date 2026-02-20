import React from 'react';
import { MapPin, Phone, Clock, Star } from 'lucide-react';
import type { Service } from '../data/services';
import { useLanguage } from '../contexts/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-gray-100 dark:bg-gray-700">
        <ImageWithFallback
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover"
        />
        
        {/* Rating Badge */}
        <div className="absolute top-3 right-3">
          <span className="flex items-center gap-1 px-3 py-1 bg-yellow-500 text-white text-sm font-bold rounded-full shadow-lg">
            <Star className="w-4 h-4 fill-current" />
            {service.rating}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          {service.name}
        </h3>

        {/* Info */}
        <div className="space-y-3 mb-4">
          <div className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
            <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>{service.address}</span>
          </div>
          
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
            <Phone className="w-5 h-5 flex-shrink-0" />
            <a 
              href={`tel:${service.phone}`}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {service.phone}
            </a>
          </div>
          
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
            <Clock className="w-5 h-5 flex-shrink-0" />
            <span>{service.workingHours}</span>
          </div>
        </div>

        {/* Services */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap gap-2">
            {service.services.map((item, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}