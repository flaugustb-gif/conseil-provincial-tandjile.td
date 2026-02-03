import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/ui/PageHeader';
import { useLanguage } from '@/contexts/LanguageContext';
import { Calendar, ArrowRight } from 'lucide-react';

import newsSession from '@/assets/news-session.jpg';
import newsVisit from '@/assets/news-visit.jpg';
import newsBudget from '@/assets/news-budget.jpg';

const Actualites: React.FC = () => {
  const { t } = useLanguage();

  const news = [
    {
      id: 1,
      titleKey: 'news.article1.title',
      excerptKey: 'news.article1.excerpt',
      dateKey: 'news.article1.date',
      categoryKey: 'news.category.sessions',
      image: newsSession,
    },
    {
      id: 2,
      titleKey: 'news.article2.title',
      excerptKey: 'news.article2.excerpt',
      dateKey: 'news.article2.date',
      categoryKey: 'news.category.official',
      image: newsVisit,
    },
    {
      id: 3,
      titleKey: 'news.article3.title',
      excerptKey: 'news.article3.excerpt',
      dateKey: 'news.article3.date',
      categoryKey: 'news.category.decisions',
      image: newsBudget,
    },
    {
      id: 4,
      titleKey: 'news.article4.title',
      excerptKey: 'news.article4.excerpt',
      dateKey: 'news.article4.date',
      categoryKey: 'news.category.development',
      image: newsSession,
    },
    {
      id: 5,
      titleKey: 'news.article5.title',
      excerptKey: 'news.article5.excerpt',
      dateKey: 'news.article5.date',
      categoryKey: 'news.category.partnerships',
      image: newsVisit,
    },
    {
      id: 6,
      titleKey: 'news.article6.title',
      excerptKey: 'news.article6.excerpt',
      dateKey: 'news.article6.date',
      categoryKey: 'news.category.events',
      image: newsBudget,
    },
  ];

  return (
    <Layout>
      <PageHeader
        title={t('page.news.title')}
        subtitle={t('page.news.subtitle')}
        breadcrumbs={[{ label: t('nav.news') }]}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {/* Featured News */}
          <div className="grid lg:grid-cols-2 gap-6 mb-12">
            <Link
              to={`/actualites/${news[0].id}`}
              className="institution-card group overflow-hidden"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={news[0].image}
                  alt={t(news[0].titleKey)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-gold bg-gold/10 px-2 py-1 rounded">
                    {t(news[0].categoryKey)}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {t(news[0].dateKey)}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {t(news[0].titleKey)}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-3">
                  {t(news[0].excerptKey)}
                </p>
                <div className="flex items-center gap-2 text-primary font-medium text-sm mt-4 group-hover:gap-3 transition-all">
                  {t('common.readmore')}
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            <div className="space-y-4">
              {news.slice(1, 4).map((item) => (
                <Link
                  key={item.id}
                  to={`/actualites/${item.id}`}
                  className="institution-card group p-4 flex gap-4"
                >
                  <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={t(item.titleKey)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-gold">
                        {t(item.categoryKey)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {t(item.dateKey)}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {t(item.titleKey)}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* All News Grid */}
          <h2 className="section-title mb-6">{t('news.all')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item) => (
              <Link
                key={item.id}
                to={`/actualites/${item.id}`}
                className="institution-card group overflow-hidden"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={t(item.titleKey)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-semibold text-gold bg-gold/10 px-2 py-1 rounded">
                      {t(item.categoryKey)}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {t(item.dateKey)}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {t(item.titleKey)}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Actualites;
