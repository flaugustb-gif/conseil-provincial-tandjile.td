import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import presidentPhoto from '@/assets/president-cpt.jpeg';
import { Quote } from 'lucide-react';

const PresidentWelcome: React.FC = () => {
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

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full -translate-x-1/3 translate-y-1/3" />
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Photo Column - Reduced size */}
          <div 
            className={`lg:col-span-2 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative max-w-xs mx-auto lg:mx-0">
              {/* Decorative frame */}
              <div className="absolute -inset-3 bg-gradient-to-br from-primary/20 to-gold/20 rounded-xl transform rotate-2" />
              <div className="absolute -inset-3 bg-gradient-to-br from-gold/20 to-primary/20 rounded-xl transform -rotate-1" />
              
              {/* Photo */}
              <div className="relative rounded-lg overflow-hidden shadow-xl">
                <img 
                  src={presidentPhoto} 
                  alt={t('president.name')}
                  className="w-full h-auto object-cover aspect-[3/4]"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 to-transparent p-4">
                  <h3 className="font-serif font-bold text-lg text-primary-foreground">
                    {t('president.name')}
                  </h3>
                  <p className="text-primary-foreground/80 text-xs">
                    {t('president.role')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div 
            className={`lg:col-span-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
              <Quote className="w-4 h-4" />
              {t('president.welcome.badge')}
            </div>
            
            <h2 className="section-title mb-6">
              {t('president.welcome.title')}
            </h2>
            
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p className="text-lg leading-relaxed">
                {t('president.welcome.message')}
              </p>
            </div>

            {/* Biography */}
            <div className="mt-8 p-6 bg-secondary rounded-xl border border-border">
              <h4 className="font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="w-8 h-1 bg-gold rounded-full" />
                {t('president.biography.title')}
              </h4>
              <div className="text-muted-foreground leading-relaxed text-sm space-y-3 whitespace-pre-line">
                {t('president.biography.content')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PresidentWelcome;
