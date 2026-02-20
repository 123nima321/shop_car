import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Heart, 
  GitCompare, 
  ArrowLeft, 
  Calendar, 
  Gauge, 
  Fuel, 
  Settings, 
  Zap,
  Droplet,
  Palette,
  MapPin,
  User,
  Phone,
  Mail,
  Eye
} from 'lucide-react';
import { mockCars } from '../data/cars';
import { useCar } from '../contexts/CarContext';
import { useLanguage } from '../contexts/LanguageContext';
import { CarCard } from '../components/CarCard';

export function CarDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { isFavorite, toggleFavorite, isInComparison, toggleComparison, addToViewHistory } = useCar();
  const [selectedImage, setSelectedImage] = useState(0);

  const car = mockCars.find(c => c.id === id);

  useEffect(() => {
    if (!car) {
      navigate('/catalog');
      return;
    }
    addToViewHistory(car.id);
    window.scrollTo(0, 0);
  }, [car?.id, navigate]); // Only depend on car.id and navigate

  if (!car) return null;

  const isFav = isFavorite(car.id);
  const isCompared = isInComparison(car.id);

  // Related cars
  const relatedCars = mockCars
    .filter(c => c.id !== car.id && (c.brand === car.brand || c.bodyType === car.bodyType))
    .slice(0, 4);

  const specs = [
    { icon: Calendar, label: t('car.year'), value: car.year.toString() },
    { icon: Gauge, label: t('car.mileage'), value: `${car.mileage.toLocaleString()} ${t('misc.km')}` },
    { icon: Fuel, label: t('car.fuelType'), value: t(`fuelType.${car.fuelType}`) },
    { icon: Settings, label: t('car.transmission'), value: t(`transmission.${car.transmission}`) },
    { icon: Zap, label: t('car.horsepower'), value: `${car.horsepower} ${t('misc.hp')}` },
    { icon: Settings, label: t('car.engine'), value: `${car.engineVolume}${t('misc.liter')} ${car.engineType}` },
    { icon: Settings, label: t('car.drivetrain'), value: t(`drivetrain.${car.drivetrain}`).toUpperCase() },
    { icon: Droplet, label: t('car.fuelConsumption'), value: `${car.fuelConsumption} ${car.fuelType === 'electric' ? 'kWh' : 'L'}/100${t('misc.km')}` },
    { icon: Palette, label: t('car.color'), value: car.color },
    { icon: Settings, label: t('car.bodyType'), value: t(`bodyType.${car.bodyType}`) },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{t('action.backToCatalog')}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg">
              {/* Main Image */}
              <div className="relative aspect-[16/10] bg-gray-100 dark:bg-gray-700">
                <img
                  src={car.images[selectedImage]}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {car.isTop && (
                    <span className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-bold rounded-full shadow-lg">
                      {t('car.top')}
                    </span>
                  )}
                  {car.condition === 'new' && (
                    <span className="px-4 py-2 bg-green-500 text-white text-sm font-bold rounded-full shadow-lg">
                      {t('condition.new')}
                    </span>
                  )}
                </div>

                {/* Views */}
                {car.views && (
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 bg-black/50 backdrop-blur-sm text-white rounded-lg">
                    <Eye className="w-4 h-4" />
                    <span className="text-sm">{car.views.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {car.images.length > 1 && (
                <div className="p-4 flex gap-2 overflow-x-auto">
                  {car.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index
                          ? 'border-blue-600'
                          : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {t('car.description')}
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {car.description}
              </p>
            </div>

            {/* Specifications */}
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {t('car.specifications')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {specs.map((spec, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <spec.icon className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{spec.label}</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Purchase Info */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                {/* Title & Price */}
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {car.brand} {car.model}
                </h1>
                <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-6">
                  ${car.price.toLocaleString()}
                </p>

                {/* Action Buttons */}
                <div className="flex gap-3 mb-6">
                  <button
                    onClick={() => toggleFavorite(car.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-colors ${
                      isFav
                        ? 'bg-red-500 text-white hover:bg-red-600'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-red-500 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
                    {isFav ? t('action.removeFromFavorites') : t('action.addToFavorites')}
                  </button>
                  <button
                    onClick={() => toggleComparison(car.id)}
                    className={`p-3 rounded-lg font-semibold transition-colors ${
                      isCompared
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-blue-500 hover:text-white'
                    }`}
                    title={t('action.addToComparison')}
                  >
                    <GitCompare className="w-5 h-5" />
                  </button>
                </div>

                {/* Seller Info */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    {t('car.seller')}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300">{car.sellerName}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <a href={`tel:${car.sellerPhone}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                        {car.sellerPhone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <a href={`mailto:${car.sellerEmail}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                        {car.sellerEmail}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300">{car.location}</span>
                    </div>
                  </div>

                  <a
                    href={`tel:${car.sellerPhone}`}
                    className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                  >
                    <Phone className="w-5 h-5" />
                    {t('car.contactSeller')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Cars */}
        {relatedCars.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {t('car.relatedCars')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedCars.map(relatedCar => (
                <CarCard key={relatedCar.id} car={relatedCar} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}