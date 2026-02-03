import React, { useEffect, useRef, useState } from 'react';
import { Scale, HandshakeIcon, Landmark, Users } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const MissionSection: React.FC = () => {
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

  const values = [
    {
      icon: Scale,
      titleKey: 'mission.democracy.title',
      descKey: 'mission.democracy.desc',
    },
    {
      icon: HandshakeIcon,
      titleKey: 'mission.decentralization.title',
      descKey: 'mission.decentralization.desc',
    },
    {
      icon: Landmark,
      titleKey: 'mission.development.title',
      descKey: 'mission.development.desc',
    },
    {
      icon: Users,
      titleKey: 'mission.participation.title',
      descKey: 'mission.participation.desc',
    },
  ];

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-secondary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full translate-x-1/3 translate-y-1/3" />
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div 
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="inline-block bg-gold/20 text-gold-dark font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
              {t('mission.institution.badge')}
            </div>
            <h2 className="section-title mb-4">
              {t('section.mission.title')}
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              {t('section.mission.description')}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {t('mission.competences')}
            </p>
          </div>

          {/* Right Content - Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((value, index) => (
              <div
                key={value.titleKey}
                className={`group bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-institution-blue-light flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                  <value.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-serif font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {t(value.titleKey)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(value.descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
