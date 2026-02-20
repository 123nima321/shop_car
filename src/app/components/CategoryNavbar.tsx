import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

interface Category {
  key: string;
  translationKey: string;
  path: string;
}

export function CategoryNavbar() {
  const { t } = useLanguage();
  const location = useLocation();

  const categories: Category[] = [
    { key: 'cars', translationKey: 'category.cars', path: '/catalog' },
    { key: 'dealers', translationKey: 'category.dealers', path: '/dealers' },
    { key: 'parts', translationKey: 'category.parts', path: '/parts' },
    { key: 'special', translationKey: 'category.special', path: '/special' },
    { key: 'services', translationKey: 'category.services', path: '/services' },
    { key: 'news', translationKey: 'category.news', path: '/news' },
  ];

  const isActive = (path: string) => {
    if (path === '/catalog') {
      return location.pathname === '/catalog' || location.pathname.startsWith('/car/');
    }
    return location.pathname === path;
  };

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-colors">
      <div className="container mx-auto px-4">
        <nav className="flex items-center overflow-x-auto scrollbar-hide">
          {categories.map((category) => {
            const active = isActive(category.path);
            
            return (
              <Link
                key={category.key}
                to={category.path}
                className={`
                  relative px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors
                  ${active 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                  }
                `}
              >
                {t(category.translationKey)}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
