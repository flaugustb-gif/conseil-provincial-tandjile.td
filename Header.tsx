import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import logoCpt from '@/assets/logo-cpt.jpeg';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'nav.home' },
    { path: '/presentation', label: 'nav.presentation' },
    { path: '/bureau', label: 'nav.bureau' },
    { path: '/commissions', label: 'nav.commissions' },
    { path: '/sessions', label: 'nav.sessions' },
    { path: '/textes', label: 'nav.texts' },
    { path: '/actualites', label: 'nav.news' },
    { path: '/galerie', label: 'nav.gallery' },
    { path: '/contact', label: 'nav.contact' },
  ];

  const languages = [
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'ar', label: 'العربية', flag: '🇹🇩' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-card shadow-md">
      {/* Republic stripe */}
      <div className="republic-stripe" />
      
      {/* Top bar with language selector */}
      <div className="bg-primary">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          <span className="text-primary-foreground/80 text-sm hidden md:block">
            {t('hero.subtitle')}
          </span>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 text-primary-foreground text-sm hover:text-gold transition-colors">
              <Globe className="w-4 h-4" />
              <span>{languages.find(l => l.code === language)?.label}</span>
              <ChevronDown className="w-3 h-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as 'fr' | 'ar' | 'en')}
                  className={language === lang.code ? 'bg-secondary' : ''}
                >
                  <span className="mr-2">{lang.flag}</span>
                  {lang.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo with CPT Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <img 
                src={logoCpt} 
                alt="Logo du Conseil Provincial de la Tandjilé" 
                className="w-14 h-14 rounded-full object-cover shadow-md group-hover:shadow-lg transition-shadow border-2 border-gold"
              />
            </div>
            <div className="flex flex-col">
              <h1 className="font-serif font-bold text-primary text-base sm:text-lg leading-tight tracking-tight uppercase">
                {t('header.council')}
              </h1>
              <h2 className="font-serif font-bold text-primary text-base sm:text-lg leading-tight tracking-tight uppercase">
                {t('header.tandjile')}
              </h2>
              <p className="text-muted-foreground text-xs mt-0.5">{t('header.republic')}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:scale-105 ${
                  isActive(item.path)
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'text-foreground hover:bg-secondary hover:text-primary'
                }`}
              >
                {t(item.label)}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="xl:hidden p-2 rounded-md text-foreground hover:bg-secondary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="xl:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navItems.map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-secondary'
                  }`}
                  style={{
                    animation: `slideUp 0.3s ease-out forwards`,
                    animationDelay: `${index * 0.05}s`,
                    opacity: 0,
                  }}
                >
                  {t(item.label)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
