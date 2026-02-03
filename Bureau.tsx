import React from 'react';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/ui/PageHeader';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBureauMembers, useCouncilors } from '@/hooks/useAdminData';
import { User, Loader2 } from 'lucide-react';
import presidentPhoto from '@/assets/president-cpt.jpeg';
import sgPhoto from '@/assets/sg-cpt.jpeg';
import sgaPhoto from '@/assets/sga-cpt.jpeg';
import { getCouncilorPhoto } from '@/utils/councilorPhotos';

const Bureau: React.FC = () => {
  const { t, language } = useLanguage();
  const { data: bureauMembers, isLoading: loadingBureau } = useBureauMembers(true);
  const { data: councilors, isLoading: loadingCouncilors } = useCouncilors(true);

  // Map photos to specific bureau members
  const getPhotoForMember = (name: string) => {
    if (name.includes('LAOUGUE') || name.includes('MALLET')) return presidentPhoto;
    if (name.includes('KEINENG')) return sgPhoto;
    if (name.includes('KELMA')) return sgaPhoto;
    return null;
  };

  // Get role based on language
  const getRole = (member: any) => {
    if (language === 'ar' && member.role_ar) return member.role_ar;
    if (language === 'en' && member.role_en) return member.role_en;
    return member.role_fr;
  };

  // Get constituency based on language
  const getConstituency = (councilor: any) => {
    if (language === 'ar' && councilor.constituency_ar) return councilor.constituency_ar;
    if (language === 'en' && councilor.constituency_en) return councilor.constituency_en;
    return councilor.constituency_fr;
  };

  return (
    <Layout>
      <PageHeader
        title={t('page.bureau.title')}
        subtitle={t('page.bureau.subtitle')}
        breadcrumbs={[{ label: t('nav.bureau') }]}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {/* Bureau Members */}
          {loadingBureau ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {bureauMembers?.map((member, index) => {
                const photo = getPhotoForMember(member.name);
                return (
                  <div
                    key={member.id}
                    className={`institution-card p-6 ${index === 0 ? 'md:col-span-2 lg:col-span-1 border-t-4 border-t-gold' : ''}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {photo ? (
                          <img src={photo} alt={member.name} className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-10 h-10 text-primary" />
                        )}
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gold uppercase tracking-wide">
                          {getRole(member)}
                        </span>
                        <h3 className="font-serif font-bold text-lg text-foreground mt-1">
                          {member.name}
                        </h3>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* All Councilors */}
          <div className="institution-card p-6 md:p-8">
            <h2 className="section-title mb-6">{t('bureau.councilors')}</h2>
            <p className="text-muted-foreground mb-6">
              {language === 'fr' && 'Le Conseil Provincial de la Tandjilé est composé de 15 conseillers représentant les différentes circonscriptions de la province.'}
              {language === 'ar' && 'يتكون المجلس الإقليمي لتندجيلي من 15 مستشارًا يمثلون مختلف الدوائر الانتخابية في المقاطعة.'}
              {language === 'en' && 'The Provincial Council of Tandjile is composed of 15 councilors representing the different constituencies of the province.'}
            </p>
            
            {loadingCouncilors ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {councilors?.map((councilor) => {
                  const photo = getCouncilorPhoto(councilor.name);
                  return (
                    <div key={councilor.id} className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden flex-shrink-0">
                        {photo ? (
                          <img src={photo} alt={councilor.name} className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-6 h-6 text-primary" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{councilor.name}</p>
                        <p className="text-xs text-muted-foreground">{getConstituency(councilor)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Bureau;
