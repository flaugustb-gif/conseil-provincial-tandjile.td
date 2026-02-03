import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Users, 
  FileText, 
  Calendar, 
  Newspaper, 
  ImageIcon,
  ArrowRight 
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const QuickAccessSection: React.FC = () => {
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

  const cards = [
    {
      path: '/presentation',
      icon: Building2,
      titleKey: 'nav.presentation',
      descKey: 'quickaccess.presentation.desc',
      color: 'from-primary to-institution-blue-light',
    },
    {
      path: '/bureau',
      icon: Users,
      titleKey: 'nav.bureau',
      descKey: 'quickaccess.bureau.desc',
      color: 'from-institution-blue-light to-primary',
    },
    {
      path: '/commissions',
      icon: FileText,
      titleKey: 'nav.commissions',
      descKey: 'quickaccess.commissions.desc',
      color: 'from-primary to-institution-blue-light',
    },
    {
      path: '/sessions',
      icon: Calendar,
      titleKey: 'nav.sessions',
      descKey: 'quickaccess.sessions.desc',
      color: 'from-institution-blue-light to-primary',
    },
    {
      path: '/actualites',
      icon: Newspaper,
      titleKey: 'nav.news',
      descKey: 'quickaccess.news.desc',
      color: 'from-primary to-institution-blue-light',
    },
    {
      path: '/galerie',
      icon: ImageIcon,
      titleKey: 'nav.gallery',
      descKey: 'quickaccess.gallery.desc',
      color: 'from-institution-blue-light to-primary',
    },
  ];

  return (
    <section ref={sectionRef} className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div 
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="section-title">{t('section.quicklinks')}</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            {t('section.quicklinks.subtitle')}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <Link
              key={card.path}
              to={card.path}
              className={`group relative bg-card rounded-xl border border-border overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-primary/30 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              <div className="relative p-6">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <card.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                
                <h3 className="font-serif font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {t(card.titleKey)}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4">
                  {t(card.descKey)}
                </p>
                
                <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-4 transition-all">
                  {t('common.readmore')}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-gold to-republic-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAccessSection;
