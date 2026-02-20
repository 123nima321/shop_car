import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Car className="w-6 h-6 text-white" />
              </div>
              <span>CarMarket</span>
            </Link>
            <p className="text-sm text-gray-400">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t('nav.catalog')}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/catalog?bodyType=sedan" className="hover:text-blue-400 transition-colors">
                  {t('bodyType.sedan')}
                </Link>
              </li>
              <li>
                <Link to="/catalog?bodyType=suv" className="hover:text-blue-400 transition-colors">
                  {t('bodyType.suv')}
                </Link>
              </li>
              <li>
                <Link to="/catalog?condition=new" className="hover:text-blue-400 transition-colors">
                  {t('condition.new')}
                </Link>
              </li>
              <li>
                <Link to="/catalog?condition=used" className="hover:text-blue-400 transition-colors">
                  {t('condition.used')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t('nav.about')}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="hover:text-blue-400 transition-colors">
                  {t('nav.favorites')}
                </Link>
              </li>
              <li>
                <Link to="/comparison" className="hover:text-blue-400 transition-colors">
                  {t('nav.comparison')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t('nav.contact')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <span>+998 90 123 45 67</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <span>info@carmarket.uz</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5" />
                <span>Tashkent, Uzbekistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center text-gray-400">
          <p>© {currentYear} CarMarket. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
