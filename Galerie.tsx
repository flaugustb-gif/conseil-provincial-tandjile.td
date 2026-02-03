import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/ui/PageHeader';
import { useLanguage } from '@/contexts/LanguageContext';
import { X } from 'lucide-react';

import newsSession from '@/assets/news-session.jpg';
import newsVisit from '@/assets/news-visit.jpg';
import newsBudget from '@/assets/news-budget.jpg';
import heroImage from '@/assets/hero-council.jpg';

const Galerie: React.FC = () => {
  const { t, language } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: t('gallery.category.all') },
    { id: 'sessions', label: t('gallery.category.sessions') },
    { id: 'visites', label: t('gallery.category.visits') },
    { id: 'evenements', label: t('gallery.category.events') },
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  const images = [
    {
      src: heroImage,
      title: { fr: 'Réunion du Conseil provincial', ar: 'اجتماع المجلس الإقليمي', en: 'Provincial Council Meeting' },
      category: 'sessions',
    },
    {
      src: newsSession,
      title: { fr: 'Session de vote', ar: 'جلسة التصويت', en: 'Voting Session' },
      category: 'sessions',
    },
    {
      src: newsVisit,
      title: { fr: 'Visite officielle', ar: 'زيارة رسمية', en: 'Official Visit' },
      category: 'visites',
    },
    {
      src: newsBudget,
      title: { fr: 'Réunion budgétaire', ar: 'اجتماع الميزانية', en: 'Budget Meeting' },
      category: 'sessions',
    },
    {
      src: heroImage,
      title: { fr: 'Assemblée plénière', ar: 'الجلسة العامة', en: 'Plenary Assembly' },
      category: 'sessions',
    },
    {
      src: newsVisit,
      title: { fr: 'Cérémonie officielle', ar: 'حفل رسمي', en: 'Official Ceremony' },
      category: 'evenements',
    },
    {
      src: newsSession,
      title: { fr: 'Délibération en cours', ar: 'المداولات الجارية', en: 'Ongoing Deliberation' },
      category: 'sessions',
    },
    {
      src: newsBudget,
      title: { fr: 'Commission de travail', ar: 'لجنة العمل', en: 'Working Commission' },
      category: 'sessions',
    },
  ];

  const filteredImages = activeCategory === 'all' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <Layout>
      <PageHeader
        title={t('page.gallery.title')}
        subtitle={t('page.gallery.subtitle')}
        breadcrumbs={[{ label: t('nav.gallery') }]}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {/* Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(image.src)}
                className="aspect-square rounded-lg overflow-hidden group cursor-pointer"
              >
                <div className="relative w-full h-full">
                  <img
                    src={image.src}
                    alt={image.title[language]}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-primary-foreground font-medium text-sm">
                      {image.title[language]}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-primary-foreground hover:text-gold transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt=""
            className="max-w-full max-h-[90vh] rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </Layout>
  );
};

export default Galerie;
