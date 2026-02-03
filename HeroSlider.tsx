import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useHeroSlides } from '@/hooks/useHeroSlides';

// Default images as fallback
import heroCouncil from '@/assets/hero-council.jpg';
import slideNature from '@/assets/slide-nature.jpg';
import slideCommunity from '@/assets/slide-community.jpg';
import slideMarket from '@/assets/slide-market.jpg';
import slideAgriculture from '@/assets/slide-agriculture.jpg';

const HeroSlider: React.FC = () => {
  const { t, language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const { data: dbSlides } = useHeroSlides();

  // Default slides as fallback
  const defaultSlides = useMemo(() => [
    {
      image: heroCouncil,
      title: t('slider.governance'),
      subtitle: t('slider.governance.sub'),
    },
    {
      image: slideNature,
      title: t('slider.province'),
      subtitle: t('slider.province.sub'),
    },
    {
      image: slideCommunity,
      title: t('slider.community'),
      subtitle: t('slider.community.sub'),
    },
    {
      image: slideMarket,
      title: t('slider.economy'),
      subtitle: t('slider.economy.sub'),
    },
    {
      image: slideAgriculture,
      title: t('slider.agriculture'),
      subtitle: t('slider.agriculture.sub'),
    },
  ], [t]);

  // Use database slides if available, otherwise use defaults
  const slides = useMemo(() => {
    if (dbSlides && dbSlides.length > 0) {
      return dbSlides.map(slide => ({
        image: slide.image_url,
        title: language === 'ar' ? (slide.title_ar || slide.title_fr) 
             : language === 'en' ? (slide.title_en || slide.title_fr) 
             : slide.title_fr,
        subtitle: language === 'ar' ? (slide.subtitle_ar || slide.subtitle_fr || '') 
                : language === 'en' ? (slide.subtitle_en || slide.subtitle_fr || '') 
                : (slide.subtitle_fr || ''),
      }));
    }
    return defaultSlides;
  }, [dbSlides, language, defaultSlides]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  // Automatic slideshow - advances every 5 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Slides - Images en arrière-plan avec meilleure visibilité */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Image de fond avec luminosité améliorée */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${slide.image})`,
              filter: 'brightness(0.85) contrast(1.1)',
            }}
          />
          {/* Overlay semi-transparent pour lisibilité du texte */}
          <div className="absolute inset-0 bg-gradient-to-r from-institution-blue/70 via-institution-blue/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-institution-blue/60 via-transparent to-institution-blue/30" />
        </div>
      ))}

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div 
            className="inline-flex items-center gap-2 bg-gold/30 border border-gold/50 rounded-full px-4 py-1.5 mb-6 animate-fade-in backdrop-blur-sm"
            style={{ animationDelay: '0.2s' }}
          >
            <span className="text-gold text-sm font-semibold">{t('hero.subtitle')}</span>
          </div>

          {/* Main Title */}
          <h1 
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg"
            style={{ 
              animation: 'slideUp 0.8s ease-out forwards',
              animationDelay: '0.3s',
              opacity: 0,
            }}
          >
            {t('hero.title')}
          </h1>

          {/* Slide Title with smooth transition */}
          <div 
            key={currentSlide}
            className="mb-6 animate-fade-in"
          >
            <p className="text-2xl md:text-3xl text-gold font-serif font-bold mb-2 drop-shadow-md">
              {slides[currentSlide].title}
            </p>
            <p className="text-lg md:text-xl text-white/95 drop-shadow-sm">
              {slides[currentSlide].subtitle}
            </p>
          </div>

          {/* Description */}
          <p 
            className="text-lg text-white/90 mb-8 max-w-2xl drop-shadow-sm"
            style={{ 
              animation: 'slideUp 0.8s ease-out forwards',
              animationDelay: '0.5s',
              opacity: 0,
            }}
          >
            {t('hero.description')}
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-wrap gap-4"
            style={{ 
              animation: 'slideUp 0.8s ease-out forwards',
              animationDelay: '0.7s',
              opacity: 0,
            }}
          >
            <Link
              to="/presentation"
              className="btn-gold inline-flex items-center gap-2 group shadow-lg"
            >
              {t('hero.cta')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="bg-white/20 backdrop-blur-sm border border-white/40 text-white font-semibold px-6 py-3 rounded-md transition-all hover:bg-white/30 shadow-lg"
            >
              {t('nav.contact')}
            </Link>
          </div>
        </div>
      </div>

      {/* Dots Indicator (passive - shows current slide position) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === currentSlide
                ? 'w-8 bg-gold'
                : 'w-2 bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Bottom gradient for smooth transition to content */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default HeroSlider;
