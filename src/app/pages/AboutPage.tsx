import React from 'react';
import { Car, Users, Shield, Award, TrendingUp, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function AboutPage() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Car,
      title: t('home.feature1.title'),
      description: t('home.feature1.desc'),
    },
    {
      icon: Shield,
      title: t('home.feature2.title'),
      description: t('home.feature2.desc'),
    },
    {
      icon: Award,
      title: t('home.feature3.title'),
      description: t('home.feature3.desc'),
    },
    {
      icon: Users,
      title: t('page.about.feature4.title'),
      description: t('page.about.feature4.desc'),
    },
    {
      icon: TrendingUp,
      title: t('page.about.feature5.title'),
      description: t('page.about.feature5.desc'),
    },
    {
      icon: Heart,
      title: t('page.about.feature6.title'),
      description: t('page.about.feature6.desc'),
    },
  ];

  const stats = [
    { value: '10,000+', label: t('page.about.stat1') },
    { value: '5,000+', label: t('page.about.stat2') },
    { value: '50+', label: t('page.about.stat3') },
    { value: '24/7', label: t('page.about.stat4') },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              {t('page.about.title')}
            </h1>
            <p className="text-xl text-blue-100">
              {t('page.about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            {t('page.about.whyUs')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4">
                  <feature.icon className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              {t('page.about.mission')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              {t('page.about.missionText')}
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              {t('page.about.goal')}
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            {t('page.about.team')}
          </h2>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              {t('page.about.teamText')}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}