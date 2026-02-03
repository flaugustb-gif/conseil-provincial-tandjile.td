import React from 'react';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/ui/PageHeader';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCommissions } from '@/hooks/useAdminData';
import { Briefcase, Building, Leaf, GraduationCap, Heart, Wifi, Loader2 } from 'lucide-react';

const Commissions: React.FC = () => {
  const { t, language } = useLanguage();
  const { data: commissions, isLoading } = useCommissions(true);

  // Map commission names to icons
  const getIconForCommission = (nameFr: string) => {
    if (nameFr.includes('Économie') || nameFr.includes('Finance')) return Briefcase;
    if (nameFr.includes('Infrastructure')) return Building;
    if (nameFr.includes('Éducation')) return GraduationCap;
    if (nameFr.includes('NTIC')) return Wifi;
    if (nameFr.includes('Environnement') || nameFr.includes('Agriculture')) return Leaf;
    if (nameFr.includes('Santé')) return Heart;
    return Briefcase;
  };

  // Get name based on language
  const getName = (commission: any) => {
    if (language === 'ar' && commission.name_ar) return commission.name_ar;
    if (language === 'en' && commission.name_en) return commission.name_en;
    return commission.name_fr;
  };

  // Get description based on language
  const getDescription = (commission: any) => {
    if (language === 'ar' && commission.description_ar) return commission.description_ar;
    if (language === 'en' && commission.description_en) return commission.description_en;
    return commission.description_fr;
  };

  return (
    <Layout>
      <PageHeader
        title={t('page.commissions.title')}
        subtitle={t('page.commissions.subtitle')}
        breadcrumbs={[{ label: t('nav.commissions') }]}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="space-y-6">
              {commissions?.map((commission) => {
                const Icon = getIconForCommission(commission.name_fr);
                return (
                  <div key={commission.id} className="institution-card overflow-hidden">
                    <div className="p-6 md:p-8">
                      <div className="flex flex-col md:flex-row md:items-start gap-4">
                        {/* Icon */}
                        <div className="w-14 h-14 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                          <Icon className="w-7 h-7 text-primary-foreground" />
                        </div>

                        {/* Content */}
                        <div className="flex-grow">
                          <h3 className="font-serif font-bold text-xl text-foreground mb-2">
                            {getName(commission)}
                          </h3>
                          
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                            <span>
                              <strong className="text-foreground">{t('commission.president')} :</strong>{' '}
                              {commission.president_name || (
                                <span className="italic">
                                  {language === 'fr' && 'Non renseigné'}
                                  {language === 'ar' && 'غير محدد'}
                                  {language === 'en' && 'Not specified'}
                                </span>
                              )}
                            </span>
                          </div>

                          <div>
                            <h4 className="font-semibold text-sm text-foreground mb-2">{t('commission.attributions')} :</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {getDescription(commission)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Commissions;
