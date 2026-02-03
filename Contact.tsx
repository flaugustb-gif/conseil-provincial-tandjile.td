import React from 'react';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/ui/PageHeader';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import logoCpt from '@/assets/logo-cpt.jpeg';

const Contact: React.FC = () => {
  const { t, language } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t('contact.form.success'));
  };

  return (
    <Layout>
      <PageHeader
        title={t('page.contact.title')}
        subtitle={t('page.contact.subtitle')}
        breadcrumbs={[{ label: t('nav.contact') }]}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              {/* Institution Card */}
              <div className="institution-card p-6 bg-primary text-primary-foreground">
                <div className="flex items-center gap-4 mb-4">
                  <img src={logoCpt} alt="Logo CPT" className="w-16 h-16 rounded-full object-cover shadow-lg border-2 border-gold" />
                  <div>
                    <h3 className="font-serif font-bold uppercase">{t('hero.title')}</h3>
                    <p className="text-primary-foreground/80 text-sm">{t('hero.subtitle')}</p>
                  </div>
                </div>
                <p className="text-primary-foreground/90 text-sm leading-relaxed">
                  {t('contact.council.desc')}
                </p>
              </div>

              <div className="institution-card p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-institution-blue-light flex items-center justify-center flex-shrink-0 shadow-lg">
                    <MapPin className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg mb-1">{t('contact.address')}</h3>
                    <p className="text-muted-foreground text-sm whitespace-pre-line">
                      {language === 'fr' && 'Laï, Province de la Tandjilé\nRépublique du Tchad'}
                      {language === 'ar' && 'لاي، مقاطعة تندجيلي\nجمهورية تشاد'}
                      {language === 'en' && 'Laï, Tandjile Province\nRepublic of Chad'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="institution-card p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-institution-blue-light flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Phone className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg mb-1">{t('contact.phone')}</h3>
                    <p className="text-muted-foreground text-sm">
                      <a href="tel:+23568762776" className="hover:text-primary transition-colors">
                        +235 68 76 27 76
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="institution-card p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-institution-blue-light flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Mail className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg mb-1">{t('contact.email')}</h3>
                    <p className="text-muted-foreground text-sm">
                      <a href="mailto:conseillprovincialdelatandjile@gmail.com" className="hover:text-primary transition-colors break-all">
                        conseillprovincialdelatandjile@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="institution-card p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-institution-blue-light flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Clock className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg mb-1">{t('contact.hours')}</h3>
                    <p className="text-muted-foreground text-sm">
                      {t('contact.hours.weekdays')}<br />
                      {t('contact.hours.saturday')}<br />
                      {t('contact.hours.sunday')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="institution-card p-6 md:p-8">
                <h2 className="section-title mb-2">{t('contact.form.title')}</h2>
                <p className="text-muted-foreground mb-6">
                  {t('contact.form.desc')}
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="group">
                      <label htmlFor="nom" className="block text-sm font-medium mb-2">
                        {t('contact.form.name')} *
                      </label>
                      <Input
                        id="nom"
                        placeholder={t('contact.form.name')}
                        required
                        className="transition-all duration-300 focus:shadow-lg"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        {t('contact.form.email')} *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={t('contact.form.email')}
                        required
                        className="transition-all duration-300 focus:shadow-lg"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="telephone" className="block text-sm font-medium mb-2">
                        {t('contact.form.phone')}
                      </label>
                      <Input
                        id="telephone"
                        placeholder="+235 XX XX XX XX"
                        className="transition-all duration-300 focus:shadow-lg"
                      />
                    </div>
                    <div>
                      <label htmlFor="objet" className="block text-sm font-medium mb-2">
                        {t('contact.form.subject')} *
                      </label>
                      <Input
                        id="objet"
                        placeholder={t('contact.form.subject')}
                        required
                        className="transition-all duration-300 focus:shadow-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      {t('contact.form.message')} *
                    </label>
                    <Textarea
                      id="message"
                      placeholder={t('contact.form.message')}
                      rows={6}
                      required
                      className="transition-all duration-300 focus:shadow-lg"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="btn-institution w-full sm:w-auto group"
                  >
                    <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                    {t('contact.form.submit')}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
