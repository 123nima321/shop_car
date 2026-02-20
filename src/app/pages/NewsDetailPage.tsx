import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, Eye, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockNews } from '../data/news';
import { NewsCard } from '../components/NewsCard';

export function NewsDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, language } = useLanguage();

  const article = mockNews.find(a => a.id === id);

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {t('page.catalog.noCars')}
          </h1>
          <Link
            to="/news"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            {t('news.backToNews')}
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ru' ? 'ru-RU' : language === 'uz' ? 'uz-UZ' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const relatedNews = mockNews
    .filter(a => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header Image */}
      <div className="relative aspect-[21/9] max-h-[500px] overflow-hidden bg-gray-900">
        <img
          src={article.image}
          alt={article.title[language]}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
        
        {/* Back Button */}
        <Link
          to="/news"
          className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md text-white rounded-lg hover:bg-white/20 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{t('news.backToNews')}</span>
        </Link>
      </div>

      {/* Article Content */}
      <article className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Category Badge */}
          <div className="mb-6">
            <span className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-full">
              {t(`news.category.${article.category}`)}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            {article.title[language]}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{formatDate(article.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{article.readTime} {t('news.readTime')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              <span>{article.views} {t('misc.results')}</span>
            </div>
            <div className="ml-auto">
              <span className="font-medium text-gray-900 dark:text-white">
                {article.author}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
              {article.preview[language]}
            </p>
            <div className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {article.content[language]}
            </div>
          </div>

          {/* Share Section */}
          <div className="py-8 border-y border-gray-200 dark:border-gray-700 mb-12">
            <div className="flex items-center gap-4">
              <span className="text-gray-600 dark:text-gray-400 font-medium">
                {t('footer.quickLinks')}:
              </span>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                  Facebook
                </button>
                <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                  Twitter
                </button>
                <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                  Telegram
                </button>
              </div>
            </div>
          </div>

          {/* Related News */}
          {relatedNews.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                {t('news.relatedNews')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedNews.map((news) => (
                  <NewsCard key={news.id} article={news} />
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
