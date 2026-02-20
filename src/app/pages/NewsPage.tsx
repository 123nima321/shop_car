import React, { useState } from 'react';
import { Newspaper, Filter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { NewsCard } from '../components/NewsCard';
import { mockNews, type NewsCategory } from '../data/news';

export function NewsPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | ''>('');

  const categories: (NewsCategory | '')[] = ['', 'market', 'prices', 'premium', 'reviews', 'electric'];

  const filteredNews = selectedCategory === ''
    ? mockNews
    : mockNews.filter(article => article.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <Newspaper className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('news.title')}
            </h1>
            <p className="text-xl text-blue-100">
              {t('news.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category || 'all'}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {category === '' ? t('news.allCategories') : t(`news.category.${category}`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              {t('page.catalog.found')}: <span className="font-bold text-gray-900 dark:text-white">{filteredNews.length}</span> {t('misc.results')}
            </p>
          </div>

          {filteredNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Newspaper className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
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