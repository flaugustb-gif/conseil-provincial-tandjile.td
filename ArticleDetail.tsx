import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import PageHeader from '@/components/ui/PageHeader';
import { useLanguage } from '@/contexts/LanguageContext';
import { Calendar, ArrowLeft, Share2, Printer } from 'lucide-react';

import newsSession from '@/assets/news-session.jpg';
import newsVisit from '@/assets/news-visit.jpg';
import newsBudget from '@/assets/news-budget.jpg';

const ArticleDetail: React.FC = () => {
  const { id } = useParams();
  const { t, language } = useLanguage();

  const articles = [
    {
      id: '1',
      titleKey: 'news.article1.title',
      dateKey: 'news.article1.date',
      categoryKey: 'news.category.sessions',
      image: newsSession,
      contentFr: `
        <p>Le Conseil provincial de la Tandjilé s'est réuni pour sa session ordinaire du premier trimestre 2026, les 8, 9 et 10 janvier 2026, au siège de l'institution à Laï.</p>
        
        <h3>Ordre du jour</h3>
        <p>Cette session a été marquée par l'examen de plusieurs dossiers importants concernant le développement de la province :</p>
        <ul>
          <li>Rapport d'exécution du budget 2025</li>
          <li>Examen du plan de développement provincial 2026-2030</li>
          <li>Délibérations sur les projets d'infrastructures</li>
          <li>Questions diverses relatives à la gouvernance locale</li>
        </ul>
        
        <h3>Décisions adoptées</h3>
        <p>Les conseillers provinciaux ont adopté à l'unanimité plusieurs délibérations visant à renforcer le développement économique et social de la province.</p>
      `,
      contentAr: `
        <p>اجتمع المجلس الإقليمي لتندجيلي في دورته العادية للربع الأول من عام 2026، في 8 و9 و10 يناير 2026، في مقر المؤسسة في لاي.</p>
        
        <h3>جدول الأعمال</h3>
        <p>تميزت هذه الدورة بدراسة عدة ملفات مهمة تتعلق بتنمية المقاطعة:</p>
        <ul>
          <li>تقرير تنفيذ ميزانية 2025</li>
          <li>دراسة خطة التنمية الإقليمية 2026-2030</li>
          <li>مداولات حول مشاريع البنية التحتية</li>
          <li>أسئلة متنوعة تتعلق بالحوكمة المحلية</li>
        </ul>
        
        <h3>القرارات المتخذة</h3>
        <p>اعتمد المستشارون الإقليميون بالإجماع عدة مداولات تهدف إلى تعزيز التنمية الاقتصادية والاجتماعية للمقاطعة.</p>
      `,
      contentEn: `
        <p>The Provincial Council of Tandjilé met for its ordinary session of the first quarter of 2026, on January 8, 9 and 10, 2026, at the institution's headquarters in Laï.</p>
        
        <h3>Agenda</h3>
        <p>This session was marked by the examination of several important files concerning the development of the province:</p>
        <ul>
          <li>2025 Budget Execution Report</li>
          <li>Review of the 2026-2030 Provincial Development Plan</li>
          <li>Deliberations on infrastructure projects</li>
          <li>Various questions related to local governance</li>
        </ul>
        
        <h3>Decisions Adopted</h3>
        <p>Provincial councilors unanimously adopted several deliberations aimed at strengthening the economic and social development of the province.</p>
      `,
    },
    {
      id: '2',
      titleKey: 'news.article2.title',
      dateKey: 'news.article2.date',
      categoryKey: 'news.category.official',
      image: newsVisit,
      contentFr: `
        <p>Le Gouverneur de la province de la Tandjilé a effectué une visite de travail au siège du Conseil provincial le 5 janvier 2026.</p>
        
        <h3>Objectif de la visite</h3>
        <p>Cette visite s'inscrit dans le cadre du renforcement de la collaboration entre l'exécutif provincial et l'organe délibérant. Elle a permis de faire le point sur l'état d'avancement des projets de développement.</p>
        
        <h3>Échanges fructueux</h3>
        <p>Le Gouverneur et les membres du bureau du Conseil ont eu des échanges fructueux sur les priorités de développement de la province.</p>
      `,
      contentAr: `
        <p>قام والي مقاطعة تندجيلي بزيارة عمل إلى مقر المجلس الإقليمي في 5 يناير 2026.</p>
        
        <h3>هدف الزيارة</h3>
        <p>تندرج هذه الزيارة في إطار تعزيز التعاون بين السلطة التنفيذية الإقليمية والهيئة التداولية. أتاحت مراجعة حالة تقدم مشاريع التنمية.</p>
        
        <h3>تبادلات مثمرة</h3>
        <p>أجرى الوالي وأعضاء مكتب المجلس تبادلات مثمرة حول أولويات تنمية المقاطعة.</p>
      `,
      contentEn: `
        <p>The Governor of Tandjilé Province made a working visit to the Provincial Council headquarters on January 5, 2026.</p>
        
        <h3>Purpose of the Visit</h3>
        <p>This visit is part of strengthening collaboration between the provincial executive and the deliberative body. It allowed reviewing the progress of development projects.</p>
        
        <h3>Fruitful Exchanges</h3>
        <p>The Governor and Council bureau members had fruitful exchanges on the province's development priorities.</p>
      `,
    },
    {
      id: '3',
      titleKey: 'news.article3.title',
      dateKey: 'news.article3.date',
      categoryKey: 'news.category.decisions',
      image: newsBudget,
      contentFr: `
        <p>Les conseillers provinciaux ont adopté à l'unanimité le budget de la province pour l'exercice 2026 lors d'une session extraordinaire tenue les 27 et 28 décembre 2025.</p>
        
        <h3>Priorités budgétaires</h3>
        <p>Les principales priorités budgétaires pour 2026 sont :</p>
        <ul>
          <li>Infrastructures routières et hydrauliques (35%)</li>
          <li>Éducation et formation (25%)</li>
          <li>Santé publique (20%)</li>
          <li>Agriculture et élevage (15%)</li>
          <li>Administration et fonctionnement (5%)</li>
        </ul>
        
        <h3>Transparence</h3>
        <p>Le Conseil provincial s'engage à assurer une gestion transparente et efficace des ressources budgétaires.</p>
      `,
      contentAr: `
        <p>اعتمد المستشارون الإقليميون بالإجماع ميزانية المقاطعة للسنة المالية 2026 خلال دورة استثنائية عقدت في 27 و28 ديسمبر 2025.</p>
        
        <h3>أولويات الميزانية</h3>
        <p>الأولويات الرئيسية للميزانية لعام 2026 هي:</p>
        <ul>
          <li>البنية التحتية للطرق والمياه (35%)</li>
          <li>التعليم والتدريب (25%)</li>
          <li>الصحة العامة (20%)</li>
          <li>الزراعة والتربية الحيوانية (15%)</li>
          <li>الإدارة والتشغيل (5%)</li>
        </ul>
        
        <h3>الشفافية</h3>
        <p>يلتزم المجلس الإقليمي بضمان إدارة شفافة وفعالة للموارد المالية.</p>
      `,
      contentEn: `
        <p>Provincial councilors unanimously adopted the province's budget for fiscal year 2026 during an extraordinary session held on December 27 and 28, 2025.</p>
        
        <h3>Budget Priorities</h3>
        <p>The main budget priorities for 2026 are:</p>
        <ul>
          <li>Road and water infrastructure (35%)</li>
          <li>Education and training (25%)</li>
          <li>Public health (20%)</li>
          <li>Agriculture and livestock (15%)</li>
          <li>Administration and operations (5%)</li>
        </ul>
        
        <h3>Transparency</h3>
        <p>The Provincial Council is committed to ensuring transparent and efficient management of budget resources.</p>
      `,
    },
  ];

  const article = articles.find(a => a.id === id) || articles[0];

  const getContent = () => {
    switch (language) {
      case 'ar':
        return article.contentAr;
      case 'en':
        return article.contentEn;
      default:
        return article.contentFr;
    }
  };

  const relatedArticles = articles.filter(a => a.id !== id).slice(0, 2);

  return (
    <Layout>
      <PageHeader
        title={t(article.titleKey)}
        breadcrumbs={[
          { label: t('nav.news'), path: '/actualites' },
          { label: t(article.categoryKey) },
        ]}
      />

      <article className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="institution-card overflow-hidden">
                {/* Featured Image */}
                <div className="aspect-video overflow-hidden">
                  <img
                    src={article.image}
                    alt={t(article.titleKey)}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Article Content */}
                <div className="p-6 md:p-8">
                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b border-border">
                    <span className="text-sm font-semibold text-gold bg-gold/10 px-3 py-1 rounded-full">
                      {t(article.categoryKey)}
                    </span>
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {t(article.dateKey)}
                    </span>
                    <div className="flex-grow" />
                    <div className="flex gap-2">
                      <button className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                        <Share2 className="w-4 h-4 text-muted-foreground" />
                      </button>
                      <button className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                        <Printer className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>

                  {/* Content */}
                  <div 
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: getContent() }}
                  />

                  {/* Back link */}
                  <div className="mt-8 pt-6 border-t border-border">
                    <Link
                      to="/actualites"
                      className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      {t('news.back')}
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="institution-card p-6">
                <h3 className="font-serif font-bold text-lg mb-4">{t('news.related')}</h3>
                <div className="space-y-4">
                  {relatedArticles.map((related) => (
                    <Link
                      key={related.id}
                      to={`/actualites/${related.id}`}
                      className="group flex gap-4"
                    >
                      <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={related.image}
                          alt={t(related.titleKey)}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                          {t(related.titleKey)}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {t(related.dateKey)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="institution-card p-6 bg-primary text-primary-foreground">
                <h3 className="font-serif font-bold text-lg mb-3">{t('news.stay.informed')}</h3>
                <p className="text-sm text-primary-foreground/80 mb-4">
                  {t('news.stay.informed.desc')}
                </p>
                <Link
                  to="/contact"
                  className="btn-gold inline-block text-sm"
                >
                  {t('news.contact.us')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
};

export default ArticleDetail;
