import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wrench, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ServiceCard } from '../components/ServiceCard';
import { mockServices, type Region } from '../data/services';

export function ServicesPage() {
  const { t } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState<Region | ''>('');

  const regions: (Region | '')[] = ['', 'tashkent', 'samarkand', 'bukhara', 'andijan', 'fergana', 'namangan'];

  const filteredServices = selectedRegion === ''
    ? mockServices
    : mockServices.filter(service => service.region === selectedRegion);

  const getRegionCount = (region: Region) => {
    return mockServices.filter(s => s.region === region).length;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <Wrench className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('services.title')}
            </h1>
            <p className="text-xl text-blue-100">
              {t('services.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Region Selector */}
      <section className="py-8 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              {t('services.selectRegion')}
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {regions.map((region) => (
              <button
                key={region || 'all'}
                onClick={() => setSelectedRegion(region)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  selectedRegion === region
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-400'
                }`}
              >
                <div className="font-bold text-gray-900 dark:text-white mb-1">
                  {region === '' ? t('parts.allCategories') : t(`services.region.${region}`)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {region === '' ? mockServices.length : getRegionCount(region)} {t('services.servicesCount')}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              {t('page.catalog.found')}: <span className="font-bold text-gray-900 dark:text-white">{filteredServices.length}</span> {t('services.servicesCount')}
            </p>
          </div>

          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Wrench className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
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