import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface NewsSectionProps {
  newsImages: string[];
}

const NewsSection: React.FC<NewsSectionProps> = ({ newsImages }) => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const news = [
    {
      id: 1,
      title: 'Session ordinaire du Conseil provincial',
      excerpt: 'Le Conseil provincial s\'est réuni pour sa session ordinaire du premier trimestre 2026.',
      date: '10 Janvier 2026',
      category: 'Sessions',
    },
    {
      id: 2,
      title: 'Visite officielle du Gouverneur',
      excerpt: 'Le Gouverneur de la province a effectué une visite de travail au siège du Conseil.',
      date: '5 Janvier 2026',
      category: 'Officiel',
    },
    {
      id: 3,
      title: 'Adoption du budget 2026',
      excerpt: 'Les conseillers ont adopté à l\'unanimité le budget provincial pour l\'exercice 2026.',
      date: '28 Décembre 2025',
      category: 'Décisions',
    },
  ];

  return (
    <section ref={sectionRef} className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div 
          className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <h2 className="section-title">{t('section.news')}</h2>
            <p className="section-subtitle">
              Restez informé des activités du Conseil provincial
            </p>
          </div>
          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all group"
          >
            {t('common.seeall')}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item, index) => (
            <Link
              key={item.id}
              to={`/actualites/${item.id}`}
              className={`group relative bg-card rounded-xl border border-border overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="aspect-video overflow-hidden">
                <img
                  src={newsImages[index] || newsImages[0]}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-gold bg-gold/10 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                </div>
                
                <h3 className="font-serif font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {item.excerpt}
                </p>

                <div className="flex items-center gap-2 text-primary font-medium text-sm mt-4 group-hover:gap-3 transition-all">
                  {t('common.readmore')}
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-gold to-republic-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
