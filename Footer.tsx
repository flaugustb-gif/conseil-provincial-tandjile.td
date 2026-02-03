import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import logoCpt from '@/assets/logo-cpt.jpeg';

const Footer: React.FC = () => {
  const { t, language } = useLanguage();

  const quickLinks = [
    { path: '/presentation', label: 'nav.presentation' },
    { path: '/bureau', label: 'nav.bureau' },
    { path: '/commissions', label: 'nav.commissions' },
    { path: '/sessions', label: 'nav.sessions' },
  ];

  const legalLinks = [
    { path: '/textes', label: 'nav.texts' },
    { path: '/actualites', label: 'nav.news' },
    { path: '/galerie', label: 'nav.gallery' },
    { path: '/contact', label: 'nav.contact' },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logoCpt} 
                alt="Logo CPT" 
                className="w-14 h-14 rounded-full object-cover shadow-lg border-2 border-gold"
              />
              <div>
                <h3 className="font-serif font-bold uppercase text-sm">{t('header.council')}</h3>
                <p className="text-sm text-primary-foreground/70">{t('header.tandjile')}</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              {t('section.mission.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-gold">{t('section.quicklinks')}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/80 hover:text-gold transition-colors hover:translate-x-1 inline-block"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-gold">{t('footer.resources')}</h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/80 hover:text-gold transition-colors hover:translate-x-1 inline-block"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-gold">{t('nav.contact')}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-gold flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">
                  {language === 'fr' && 'Laï, Province de la Tandjilé, Tchad'}
                  {language === 'ar' && 'لاي، مقاطعة تندجيلي، تشاد'}
                  {language === 'en' && 'Laï, Tandjile Province, Chad'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:+23568762776" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors">
                  +235 68 76 27 76
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="mailto:conseillprovincialdelatandjile@gmail.com" className="text-sm text-primary-foreground/80 hover:text-gold transition-colors break-all">
                  conseillprovincialdelatandjile@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">{t('contact.hours.weekdays')}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} {t('header.council')} {t('header.tandjile')}. {t('footer.rights')}.
          </p>
          <p className="text-sm text-primary-foreground/60">
            {t('hero.subtitle')}
          </p>
        </div>
      </div>
      
      {/* Republic stripe */}
      <div className="republic-stripe" />
    </footer>
  );
};

export default Footer;
