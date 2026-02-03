import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'ar' | 'en';

interface Translations {
  [key: string]: {
    fr: string;
    ar: string;
    en: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.home': {
    fr: 'Accueil',
    ar: 'الرئيسية',
    en: 'Home',
  },
  'nav.presentation': {
    fr: 'Présentation',
    ar: 'تقديم',
    en: 'Presentation',
  },
  'nav.bureau': {
    fr: 'Bureau du Conseil',
    ar: 'مكتب المجلس',
    en: 'Council Bureau',
  },
  'nav.commissions': {
    fr: 'Commissions',
    ar: 'اللجان',
    en: 'Commissions',
  },
  'nav.sessions': {
    fr: 'Sessions',
    ar: 'الدورات',
    en: 'Sessions',
  },
  'nav.texts': {
    fr: 'Textes officiels',
    ar: 'النصوص الرسمية',
    en: 'Official Texts',
  },
  'nav.news': {
    fr: 'Actualités',
    ar: 'الأخبار',
    en: 'News',
  },
  'nav.gallery': {
    fr: 'Galerie',
    ar: 'معرض الصور',
    en: 'Gallery',
  },
  'nav.contact': {
    fr: 'Contact',
    ar: 'اتصل بنا',
    en: 'Contact',
  },
  // Header
  'header.council': {
    fr: 'Conseil Provincial',
    ar: 'المجلس الإقليمي',
    en: 'Provincial Council',
  },
  'header.tandjile': {
    fr: 'de la Tandjilé',
    ar: 'لتندجيلي',
    en: 'of Tandjilé',
  },
  'header.republic': {
    fr: 'République du Tchad',
    ar: 'جمهورية تشاد',
    en: 'Republic of Chad',
  },
  // Hero
  'hero.title': {
    fr: 'Conseil Provincial de la Tandjilé',
    ar: 'المجلس الإقليمي لتندجيلي',
    en: 'Provincial Council of Tandjilé',
  },
  'hero.subtitle': {
    fr: 'République du Tchad',
    ar: 'جمهورية تشاد',
    en: 'Republic of Chad',
  },
  'hero.description': {
    fr: 'Organe délibérant au service de la décentralisation et du développement territorial',
    ar: 'هيئة تداولية في خدمة اللامركزية والتنمية الإقليمية',
    en: 'Deliberative body serving decentralization and territorial development',
  },
  'hero.cta': {
    fr: 'Découvrir le Conseil',
    ar: 'اكتشف المجلس',
    en: 'Discover the Council',
  },
  // Hero Slider
  'slider.governance': {
    fr: 'Gouvernance Locale',
    ar: 'الحوكمة المحلية',
    en: 'Local Governance',
  },
  'slider.governance.sub': {
    fr: 'Au service de la décentralisation',
    ar: 'في خدمة اللامركزية',
    en: 'Serving decentralization',
  },
  'slider.province': {
    fr: 'Province de la Tandjilé',
    ar: 'مقاطعة تندجيلي',
    en: 'Tandjilé Province',
  },
  'slider.province.sub': {
    fr: 'Richesse naturelle et biodiversité',
    ar: 'الثروة الطبيعية والتنوع البيولوجي',
    en: 'Natural wealth and biodiversity',
  },
  'slider.community': {
    fr: 'Notre Communauté',
    ar: 'مجتمعنا',
    en: 'Our Community',
  },
  'slider.community.sub': {
    fr: 'Unis pour le développement',
    ar: 'متحدون من أجل التنمية',
    en: 'United for development',
  },
  'slider.economy': {
    fr: 'Vie Économique',
    ar: 'الحياة الاقتصادية',
    en: 'Economic Life',
  },
  'slider.economy.sub': {
    fr: 'Dynamisme et entrepreneuriat local',
    ar: 'الديناميكية وريادة الأعمال المحلية',
    en: 'Dynamism and local entrepreneurship',
  },
  'slider.agriculture': {
    fr: 'Agriculture et Élevage',
    ar: 'الزراعة والتربية الحيوانية',
    en: 'Agriculture and Livestock',
  },
  'slider.agriculture.sub': {
    fr: 'Piliers de notre économie',
    ar: 'ركائز اقتصادنا',
    en: 'Pillars of our economy',
  },
  // Sections
  'section.mission.title': {
    fr: 'Notre Mission',
    ar: 'مهمتنا',
    en: 'Our Mission',
  },
  'section.mission.description': {
    fr: 'Le Conseil provincial de la Tandjilé est l\'organe délibérant de la province, représentant les collectivités territoriales décentralisées.',
    ar: 'المجلس الإقليمي لتندجيلي هو الهيئة التداولية للمقاطعة، التي تمثل الجماعات الإقليمية اللامركزية.',
    en: 'The Provincial Council of Tandjilé is the deliberative body of the province, representing decentralized territorial authorities.',
  },
  'section.quicklinks': {
    fr: 'Accès rapide',
    ar: 'الوصول السريع',
    en: 'Quick Access',
  },
  'section.quicklinks.subtitle': {
    fr: 'Accédez rapidement aux informations essentielles du Conseil provincial',
    ar: 'الوصول السريع إلى المعلومات الأساسية للمجلس الإقليمي',
    en: 'Quickly access essential information of the Provincial Council',
  },
  'section.news': {
    fr: 'Actualités récentes',
    ar: 'أخبار حديثة',
    en: 'Recent News',
  },
  // Quick access descriptions
  'quickaccess.presentation.desc': {
    fr: 'Découvrez l\'histoire et les missions du Conseil provincial',
    ar: 'اكتشف تاريخ ومهام المجلس الإقليمي',
    en: 'Discover the history and missions of the Provincial Council',
  },
  'quickaccess.bureau.desc': {
    fr: 'Rencontrez les membres élus qui dirigent le Conseil',
    ar: 'تعرف على الأعضاء المنتخبين الذين يديرون المجلس',
    en: 'Meet the elected members who lead the Council',
  },
  'quickaccess.commissions.desc': {
    fr: 'Les commissions spécialisées et leurs attributions',
    ar: 'اللجان المتخصصة وصلاحياتها',
    en: 'Specialized commissions and their attributions',
  },
  'quickaccess.sessions.desc': {
    fr: 'Calendrier des sessions et délibérations adoptées',
    ar: 'جدول الدورات والمداولات المعتمدة',
    en: 'Session calendar and adopted deliberations',
  },
  'quickaccess.news.desc': {
    fr: 'Les dernières nouvelles et communiqués officiels',
    ar: 'آخر الأخبار والبيانات الرسمية',
    en: 'Latest news and official announcements',
  },
  'quickaccess.gallery.desc': {
    fr: 'Photos et médias des activités du Conseil',
    ar: 'صور ووسائط أنشطة المجلس',
    en: 'Photos and media of Council activities',
  },
  // Mission section values
  'mission.democracy.title': {
    fr: 'Démocratie locale',
    ar: 'الديمقراطية المحلية',
    en: 'Local Democracy',
  },
  'mission.democracy.desc': {
    fr: 'Représentation démocratique des citoyens de la province',
    ar: 'التمثيل الديمقراطي لمواطني المقاطعة',
    en: 'Democratic representation of provincial citizens',
  },
  'mission.decentralization.title': {
    fr: 'Décentralisation',
    ar: 'اللامركزية',
    en: 'Decentralization',
  },
  'mission.decentralization.desc': {
    fr: 'Promotion de la gouvernance de proximité et de l\'autonomie locale',
    ar: 'تعزيز الحوكمة القريبة والاستقلالية المحلية',
    en: 'Promoting local governance and autonomy',
  },
  'mission.development.title': {
    fr: 'Développement',
    ar: 'التنمية',
    en: 'Development',
  },
  'mission.development.desc': {
    fr: 'Impulsion du développement économique et social du territoire',
    ar: 'دفع التنمية الاقتصادية والاجتماعية للإقليم',
    en: 'Driving economic and social development of the territory',
  },
  'mission.participation.title': {
    fr: 'Participation',
    ar: 'المشاركة',
    en: 'Participation',
  },
  'mission.participation.desc': {
    fr: 'Implication des citoyens dans les décisions locales',
    ar: 'إشراك المواطنين في القرارات المحلية',
    en: 'Involving citizens in local decisions',
  },
  'mission.institution.badge': {
    fr: 'Institution républicaine',
    ar: 'مؤسسة جمهورية',
    en: 'Republican Institution',
  },
  'mission.competences': {
    fr: 'Le Conseil provincial exerce des compétences en matière de planification du développement, d\'aménagement du territoire, de promotion économique et sociale, ainsi que de préservation de l\'environnement et du patrimoine culturel de la province de la Tandjilé.',
    ar: 'يمارس المجلس الإقليمي صلاحيات في مجال تخطيط التنمية، وتهيئة الإقليم، والترويج الاقتصادي والاجتماعي، فضلاً عن الحفاظ على البيئة والتراث الثقافي لمقاطعة تندجيلي.',
    en: 'The Provincial Council exercises competencies in development planning, territorial planning, economic and social promotion, as well as preservation of the environment and cultural heritage of Tandjilé province.',
  },
  // Footer
  'footer.rights': {
    fr: 'Tous droits réservés',
    ar: 'جميع الحقوق محفوظة',
    en: 'All rights reserved',
  },
  'footer.address': {
    fr: 'Laï, Province de la Tandjilé, Tchad',
    ar: 'لاي، مقاطعة تندجيلي، تشاد',
    en: 'Laï, Tandjilé Province, Chad',
  },
  'footer.quicklinks': {
    fr: 'Liens rapides',
    ar: 'روابط سريعة',
    en: 'Quick Links',
  },
  'footer.resources': {
    fr: 'Ressources',
    ar: 'الموارد',
    en: 'Resources',
  },
  'footer.legal': {
    fr: 'Mentions légales',
    ar: 'إشعار قانوني',
    en: 'Legal Notice',
  },
  'footer.privacy': {
    fr: 'Politique de confidentialité',
    ar: 'سياسة الخصوصية',
    en: 'Privacy Policy',
  },
  'footer.sitemap': {
    fr: 'Plan du site',
    ar: 'خريطة الموقع',
    en: 'Sitemap',
  },
  // Pages
  'page.presentation.title': {
    fr: 'Présentation du Conseil Provincial',
    ar: 'تقديم المجلس الإقليمي',
    en: 'Presentation of the Provincial Council',
  },
  'page.presentation.subtitle': {
    fr: 'Découvrez l\'histoire, les missions et les valeurs du Conseil provincial de la Tandjilé',
    ar: 'اكتشف تاريخ ومهام وقيم المجلس الإقليمي لتندجيلي',
    en: 'Discover the history, missions and values of the Provincial Council of Tandjilé',
  },
  'page.bureau.title': {
    fr: 'Bureau du Conseil',
    ar: 'مكتب المجلس',
    en: 'Council Bureau',
  },
  'page.bureau.subtitle': {
    fr: 'Les membres élus qui dirigent et animent le Conseil provincial',
    ar: 'الأعضاء المنتخبون الذين يديرون ويُحركون المجلس الإقليمي',
    en: 'Elected members who lead and run the Provincial Council',
  },
  'page.commissions.title': {
    fr: 'Commissions et Attributions',
    ar: 'اللجان والصلاحيات',
    en: 'Commissions and Attributions',
  },
  'page.commissions.subtitle': {
    fr: 'Les commissions permanentes du Conseil provincial et leurs domaines de compétence',
    ar: 'اللجان الدائمة للمجلس الإقليمي ومجالات اختصاصها',
    en: 'Permanent commissions of the Provincial Council and their areas of expertise',
  },
  'page.sessions.title': {
    fr: 'Sessions et Délibérations',
    ar: 'الدورات والمداولات',
    en: 'Sessions and Deliberations',
  },
  'page.sessions.subtitle': {
    fr: 'Calendrier des sessions et archives des délibérations du Conseil provincial',
    ar: 'جدول الدورات وأرشيف مداولات المجلس الإقليمي',
    en: 'Session calendar and deliberation archives of the Provincial Council',
  },
  'page.texts.title': {
    fr: 'Textes Officiels et Décisions',
    ar: 'النصوص الرسمية والقرارات',
    en: 'Official Texts and Decisions',
  },
  'page.texts.subtitle': {
    fr: 'Accédez aux délibérations, décisions et textes officiels du Conseil provincial',
    ar: 'الوصول إلى المداولات والقرارات والنصوص الرسمية للمجلس الإقليمي',
    en: 'Access deliberations, decisions and official texts of the Provincial Council',
  },
  'page.news.title': {
    fr: 'Actualités et Communiqués',
    ar: 'الأخبار والبيانات',
    en: 'News and Announcements',
  },
  'page.news.subtitle': {
    fr: 'Suivez l\'actualité du Conseil provincial et les communiqués officiels',
    ar: 'تابع أخبار المجلس الإقليمي والبيانات الرسمية',
    en: 'Follow the news of the Provincial Council and official announcements',
  },
  'page.gallery.title': {
    fr: 'Galerie Photos et Médias',
    ar: 'معرض الصور والوسائط',
    en: 'Photo Gallery and Media',
  },
  'page.gallery.subtitle': {
    fr: 'Découvrez en images les activités du Conseil provincial de la Tandjilé',
    ar: 'اكتشف بالصور أنشطة المجلس الإقليمي لتندجيلي',
    en: 'Discover in images the activities of the Provincial Council of Tandjilé',
  },
  'page.contact.title': {
    fr: 'Contact Institutionnel',
    ar: 'الاتصال المؤسسي',
    en: 'Institutional Contact',
  },
  'page.contact.subtitle': {
    fr: 'Contactez le Conseil provincial de la Tandjilé',
    ar: 'تواصل مع المجلس الإقليمي لتندجيلي',
    en: 'Contact the Provincial Council of Tandjilé',
  },
  // Presentation page
  'presentation.history.title': {
    fr: 'Historique',
    ar: 'التاريخ',
    en: 'History',
  },
  'presentation.history.p1': {
    fr: 'Le Conseil provincial de la Tandjilé est l\'organe délibérant de la province, créé dans le cadre de la décentralisation administrative de la République du Tchad. Il représente les collectivités territoriales et participe activement à la gouvernance locale.',
    ar: 'المجلس الإقليمي لتندجيلي هو الهيئة التداولية للمقاطعة، أُنشئ في إطار اللامركزية الإدارية لجمهورية تشاد. يمثل الجماعات الإقليمية ويشارك بفعالية في الحوكمة المحلية.',
    en: 'The Provincial Council of Tandjilé is the deliberative body of the province, created as part of the administrative decentralization of the Republic of Chad. It represents territorial authorities and actively participates in local governance.',
  },
  'presentation.history.p2': {
    fr: 'Située au sud-ouest du Tchad, la province de la Tandjilé avec son chef-lieu à Laï, est l\'une des provinces les plus dynamiques du pays. Le Conseil provincial œuvre pour le développement économique, social et culturel de ses habitants.',
    ar: 'تقع في جنوب غرب تشاد، مقاطعة تندجيلي بعاصمتها لاي، وهي من أكثر المقاطعات ديناميكية في البلاد. يعمل المجلس الإقليمي من أجل التنمية الاقتصادية والاجتماعية والثقافية لسكانها.',
    en: 'Located in southwestern Chad, the province of Tandjilé with its capital at Laï, is one of the most dynamic provinces of the country. The Provincial Council works for the economic, social and cultural development of its inhabitants.',
  },
  'presentation.legal.title': {
    fr: 'Cadre juridique',
    ar: 'الإطار القانوني',
    en: 'Legal Framework',
  },
  'presentation.legal.description': {
    fr: 'Le Conseil provincial exerce ses compétences conformément à la Constitution de la République du Tchad et aux lois organiques sur la décentralisation. Il dispose d\'une autonomie administrative et financière dans le cadre des compétences qui lui sont dévolues.',
    ar: 'يمارس المجلس الإقليمي صلاحياته وفقاً لدستور جمهورية تشاد والقوانين التنظيمية المتعلقة باللامركزية. يتمتع باستقلالية إدارية ومالية في إطار الصلاحيات الموكلة إليه.',
    en: 'The Provincial Council exercises its powers in accordance with the Constitution of the Republic of Chad and organic laws on decentralization. It has administrative and financial autonomy within the framework of the powers devolved to it.',
  },
  'presentation.legal.item1': {
    fr: 'Constitution de la République du Tchad',
    ar: 'دستور جمهورية تشاد',
    en: 'Constitution of the Republic of Chad',
  },
  'presentation.legal.item2': {
    fr: 'Loi organique sur la décentralisation',
    ar: 'القانون التنظيمي للامركزية',
    en: 'Organic law on decentralization',
  },
  'presentation.legal.item3': {
    fr: 'Règlement intérieur du Conseil provincial',
    ar: 'النظام الداخلي للمجلس الإقليمي',
    en: 'Internal regulations of the Provincial Council',
  },
  'presentation.mission.title': {
    fr: 'Notre Mission',
    ar: 'مهمتنا',
    en: 'Our Mission',
  },
  'presentation.mission.description': {
    fr: 'Représenter les citoyens de la province, délibérer sur les affaires locales et promouvoir le développement territorial durable.',
    ar: 'تمثيل مواطني المقاطعة، والتداول في الشؤون المحلية، وتعزيز التنمية الإقليمية المستدامة.',
    en: 'Represent the citizens of the province, deliberate on local affairs and promote sustainable territorial development.',
  },
  'presentation.vision.title': {
    fr: 'Notre Vision',
    ar: 'رؤيتنا',
    en: 'Our Vision',
  },
  'presentation.vision.description': {
    fr: 'Faire de la Tandjilé une province modèle en matière de gouvernance locale, de transparence et de développement participatif.',
    ar: 'جعل تندجيلي مقاطعة نموذجية في الحوكمة المحلية والشفافية والتنمية التشاركية.',
    en: 'Make Tandjilé a model province in local governance, transparency and participatory development.',
  },
  'presentation.stats.title': {
    fr: 'Chiffres clés',
    ar: 'الأرقام الرئيسية',
    en: 'Key Figures',
  },
  'presentation.stats.councilors': {
    fr: 'Conseillers provinciaux',
    ar: 'مستشارون إقليميون',
    en: 'Provincial councilors',
  },
  'presentation.stats.commissions': {
    fr: 'Commissions permanentes',
    ar: 'لجان دائمة',
    en: 'Permanent commissions',
  },
  'presentation.stats.sessions': {
    fr: 'Sessions ordinaires/an',
    ar: 'دورات عادية/سنة',
    en: 'Ordinary sessions/year',
  },
  'presentation.location.title': {
    fr: 'Notre Localisation',
    ar: 'موقعنا',
    en: 'Our Location',
  },
  'presentation.location.description': {
    fr: 'Le siège du Conseil provincial est situé à Laï, chef-lieu de la province de la Tandjilé, au sud-ouest du Tchad.',
    ar: 'يقع مقر المجلس الإقليمي في لاي، عاصمة مقاطعة تندجيلي، جنوب غرب تشاد.',
    en: 'The headquarters of the Provincial Council is located in Laï, capital of Tandjilé Province, in southwestern Chad.',
  },
  'presentation.location.mapTitle': {
    fr: 'Carte de Laï, Tandjilé, Tchad',
    ar: 'خريطة لاي، تندجيلي، تشاد',
    en: 'Map of Laï, Tandjilé, Chad',
  },
  'presentation.location.address': {
    fr: 'Adresse',
    ar: 'العنوان',
    en: 'Address',
  },
  // Bureau page
  'bureau.president': {
    fr: 'Président du Conseil',
    ar: 'رئيس المجلس',
    en: 'Council President',
  },
  'bureau.vp1': {
    fr: '1er Vice-Président',
    ar: 'النائب الأول للرئيس',
    en: '1st Vice-President',
  },
  'bureau.vp2': {
    fr: '2ème Vice-Président',
    ar: 'النائب الثاني للرئيس',
    en: '2nd Vice-President',
  },
  'bureau.sg': {
    fr: 'Secrétaire Général',
    ar: 'الأمين العام',
    en: 'General Secretary',
  },
  'bureau.treasurer': {
    fr: 'Trésorier',
    ar: 'أمين الصندوق',
    en: 'Treasurer',
  },
  'bureau.president.desc': {
    fr: 'Préside les sessions du Conseil et représente l\'institution',
    ar: 'يترأس جلسات المجلس ويمثل المؤسسة',
    en: 'Presides over Council sessions and represents the institution',
  },
  'bureau.vp1.desc': {
    fr: 'Assiste le Président et le supplée en cas d\'absence',
    ar: 'يساعد الرئيس وينوب عنه في حالة غيابه',
    en: 'Assists the President and substitutes in case of absence',
  },
  'bureau.vp2.desc': {
    fr: 'Membre du bureau exécutif du Conseil',
    ar: 'عضو في المكتب التنفيذي للمجلس',
    en: 'Member of the Council executive bureau',
  },
  'bureau.sg.desc': {
    fr: 'Assure le secrétariat des sessions et la gestion administrative',
    ar: 'يتولى أمانة الجلسات والإدارة',
    en: 'Ensures session secretariat and administrative management',
  },
  'bureau.treasurer.desc': {
    fr: 'Gère les finances et le budget du Conseil provincial',
    ar: 'يدير المالية وميزانية المجلس الإقليمي',
    en: 'Manages finances and budget of the Provincial Council',
  },
  'bureau.councilors': {
    fr: 'Conseillers provinciaux',
    ar: 'المستشارون الإقليميون',
    en: 'Provincial Councilors',
  },
  'bureau.councilors.desc': {
    fr: 'Le Conseil provincial de la Tandjilé est composé de 25 conseillers élus représentant les différentes circonscriptions de la province.',
    ar: 'يتكون المجلس الإقليمي لتندجيلي من 25 مستشاراً منتخباً يمثلون مختلف الدوائر الانتخابية في المقاطعة.',
    en: 'The Provincial Council of Tandjilé is composed of 25 elected councilors representing the different constituencies of the province.',
  },
  'bureau.councilor': {
    fr: 'Conseiller',
    ar: 'مستشار',
    en: 'Councilor',
  },
  'bureau.constituency': {
    fr: 'Circonscription',
    ar: 'الدائرة الانتخابية',
    en: 'Constituency',
  },
  'bureau.list.note': {
    fr: 'Liste complète disponible sur demande au secrétariat du Conseil',
    ar: 'القائمة الكاملة متاحة عند الطلب من أمانة المجلس',
    en: 'Full list available upon request from Council secretariat',
  },
  // Commissions page
  'commission.finance': {
    fr: 'Commission des Finances et du Budget',
    ar: 'لجنة المالية والميزانية',
    en: 'Finance and Budget Commission',
  },
  'commission.development': {
    fr: 'Commission de l\'Aménagement et du Développement',
    ar: 'لجنة التهيئة والتنمية',
    en: 'Planning and Development Commission',
  },
  'commission.education': {
    fr: 'Commission de l\'Éducation et de la Culture',
    ar: 'لجنة التعليم والثقافة',
    en: 'Education and Culture Commission',
  },
  'commission.social': {
    fr: 'Commission des Affaires Sociales',
    ar: 'لجنة الشؤون الاجتماعية',
    en: 'Social Affairs Commission',
  },
  'commission.environment': {
    fr: 'Commission de l\'Environnement et du Développement Rural',
    ar: 'لجنة البيئة والتنمية الريفية',
    en: 'Environment and Rural Development Commission',
  },
  'commission.president': {
    fr: 'Président',
    ar: 'الرئيس',
    en: 'President',
  },
  'commission.members': {
    fr: 'Membres',
    ar: 'الأعضاء',
    en: 'Members',
  },
  'commission.councilors': {
    fr: 'conseillers',
    ar: 'مستشارين',
    en: 'councilors',
  },
  'commission.attributions': {
    fr: 'Attributions',
    ar: 'الصلاحيات',
    en: 'Attributions',
  },
  // Commission attributions
  'commission.finance.attr1': {
    fr: 'Examen et vote du budget provincial',
    ar: 'دراسة والتصويت على الميزانية الإقليمية',
    en: 'Review and vote on provincial budget',
  },
  'commission.finance.attr2': {
    fr: 'Contrôle de l\'exécution budgétaire',
    ar: 'مراقبة تنفيذ الميزانية',
    en: 'Budget execution control',
  },
  'commission.finance.attr3': {
    fr: 'Fiscalité locale',
    ar: 'الضرائب المحلية',
    en: 'Local taxation',
  },
  'commission.finance.attr4': {
    fr: 'Gestion du patrimoine',
    ar: 'إدارة الممتلكات',
    en: 'Asset management',
  },
  'commission.development.attr1': {
    fr: 'Planification territoriale',
    ar: 'التخطيط الإقليمي',
    en: 'Territorial planning',
  },
  'commission.development.attr2': {
    fr: 'Infrastructures et équipements',
    ar: 'البنية التحتية والمعدات',
    en: 'Infrastructure and equipment',
  },
  'commission.development.attr3': {
    fr: 'Transport et voirie',
    ar: 'النقل والطرق',
    en: 'Transport and roads',
  },
  'commission.development.attr4': {
    fr: 'Habitat et urbanisme',
    ar: 'الإسكان والتعمير',
    en: 'Housing and urban planning',
  },
  'commission.education.attr1': {
    fr: 'Éducation et formation',
    ar: 'التعليم والتدريب',
    en: 'Education and training',
  },
  'commission.education.attr2': {
    fr: 'Culture et patrimoine',
    ar: 'الثقافة والتراث',
    en: 'Culture and heritage',
  },
  'commission.education.attr3': {
    fr: 'Jeunesse et sports',
    ar: 'الشباب والرياضة',
    en: 'Youth and sports',
  },
  'commission.education.attr4': {
    fr: 'Loisirs et tourisme',
    ar: 'الترفيه والسياحة',
    en: 'Leisure and tourism',
  },
  'commission.social.attr1': {
    fr: 'Santé publique',
    ar: 'الصحة العامة',
    en: 'Public health',
  },
  'commission.social.attr2': {
    fr: 'Action sociale',
    ar: 'العمل الاجتماعي',
    en: 'Social action',
  },
  'commission.social.attr3': {
    fr: 'Protection des personnes vulnérables',
    ar: 'حماية الفئات الهشة',
    en: 'Protection of vulnerable persons',
  },
  'commission.social.attr4': {
    fr: 'Solidarité et entraide',
    ar: 'التضامن والتكافل',
    en: 'Solidarity and mutual aid',
  },
  'commission.environment.attr1': {
    fr: 'Protection de l\'environnement',
    ar: 'حماية البيئة',
    en: 'Environmental protection',
  },
  'commission.environment.attr2': {
    fr: 'Agriculture et élevage',
    ar: 'الزراعة والتربية الحيوانية',
    en: 'Agriculture and livestock',
  },
  'commission.environment.attr3': {
    fr: 'Gestion des ressources naturelles',
    ar: 'إدارة الموارد الطبيعية',
    en: 'Natural resources management',
  },
  'commission.environment.attr4': {
    fr: 'Développement rural',
    ar: 'التنمية الريفية',
    en: 'Rural development',
  },
  // Sessions page
  'sessions.upcoming': {
    fr: 'Sessions à venir',
    ar: 'الدورات القادمة',
    en: 'Upcoming Sessions',
  },
  'sessions.past': {
    fr: 'Sessions passées',
    ar: 'الدورات السابقة',
    en: 'Past Sessions',
  },
  'sessions.upcoming.status': {
    fr: 'À venir',
    ar: 'قادمة',
    en: 'Upcoming',
  },
  'sessions.agenda': {
    fr: 'Ordre du jour prévisionnel',
    ar: 'جدول الأعمال المتوقع',
    en: 'Provisional agenda',
  },
  'sessions.deliberations': {
    fr: 'délibérations',
    ar: 'مداولات',
    en: 'deliberations',
  },
  'sessions.calendar': {
    fr: 'Calendrier des sessions',
    ar: 'جدول الدورات',
    en: 'Session Calendar',
  },
  'sessions.calendar.desc': {
    fr: 'Le Conseil provincial se réunit en session ordinaire quatre fois par an. Des sessions extraordinaires peuvent être convoquées selon les besoins.',
    ar: 'يجتمع المجلس الإقليمي في دورة عادية أربع مرات في السنة. يمكن عقد دورات استثنائية حسب الحاجة.',
    en: 'The Provincial Council meets in ordinary session four times a year. Extraordinary sessions may be convened as needed.',
  },
  'sessions.next.dates': {
    fr: 'Prochaines dates',
    ar: 'التواريخ القادمة',
    en: 'Next Dates',
  },
  'sessions.ordinary': {
    fr: 'Session ordinaire',
    ar: 'دورة عادية',
    en: 'Ordinary session',
  },
  'sessions.session.q1': {
    fr: 'Session ordinaire du 1er trimestre 2026',
    ar: 'الدورة العادية للربع الأول 2026',
    en: 'Ordinary session Q1 2026',
  },
  'sessions.session.q4.2025': {
    fr: 'Session ordinaire du 4ème trimestre 2025',
    ar: 'الدورة العادية للربع الرابع 2025',
    en: 'Ordinary session Q4 2025',
  },
  'sessions.session.budget': {
    fr: 'Session extraordinaire - Budget 2026',
    ar: 'دورة استثنائية - ميزانية 2026',
    en: 'Extraordinary session - Budget 2026',
  },
  'sessions.session.q3.2025': {
    fr: 'Session ordinaire du 3ème trimestre 2025',
    ar: 'الدورة العادية للربع الثالث 2025',
    en: 'Ordinary session Q3 2025',
  },
  'sessions.agenda.item1': {
    fr: 'Examen du rapport d\'activités',
    ar: 'دراسة تقرير الأنشطة',
    en: 'Review of activity report',
  },
  'sessions.agenda.item2': {
    fr: 'Budget prévisionnel',
    ar: 'الميزانية التقديرية',
    en: 'Provisional budget',
  },
  'sessions.agenda.item3': {
    fr: 'Questions diverses',
    ar: 'أسئلة متنوعة',
    en: 'Miscellaneous questions',
  },
  'sessions.doc.report': {
    fr: 'Compte-rendu de session',
    ar: 'تقرير الجلسة',
    en: 'Session report',
  },
  'sessions.doc.deliberations': {
    fr: 'Délibérations adoptées',
    ar: 'المداولات المعتمدة',
    en: 'Adopted deliberations',
  },
  'sessions.doc.budget': {
    fr: 'Budget 2026 adopté',
    ar: 'ميزانية 2026 المعتمدة',
    en: 'Budget 2026 adopted',
  },
  'sessions.t1': {
    fr: 'Session T1 2026',
    ar: 'دورة الربع الأول 2026',
    en: 'Session Q1 2026',
  },
  'sessions.t2': {
    fr: 'Session T2 2026',
    ar: 'دورة الربع الثاني 2026',
    en: 'Session Q2 2026',
  },
  'sessions.march': {
    fr: 'Mars',
    ar: 'مارس',
    en: 'March',
  },
  'sessions.june': {
    fr: 'Juin',
    ar: 'يونيو',
    en: 'June',
  },
  // Textes page
  'texts.search': {
    fr: 'Rechercher un document...',
    ar: 'البحث عن وثيقة...',
    en: 'Search for a document...',
  },
  'texts.category.all': {
    fr: 'Tous',
    ar: 'الكل',
    en: 'All',
  },
  'texts.category.deliberations': {
    fr: 'Délibérations',
    ar: 'المداولات',
    en: 'Deliberations',
  },
  'texts.category.decisions': {
    fr: 'Décisions',
    ar: 'القرارات',
    en: 'Decisions',
  },
  'texts.category.regulations': {
    fr: 'Règlements',
    ar: 'الأنظمة',
    en: 'Regulations',
  },
  'texts.download': {
    fr: 'Télécharger',
    ar: 'تحميل',
    en: 'Download',
  },
  'texts.previous': {
    fr: 'Précédent',
    ar: 'السابق',
    en: 'Previous',
  },
  'texts.next': {
    fr: 'Suivant',
    ar: 'التالي',
    en: 'Next',
  },
  // Document titles
  'texts.doc1.title': {
    fr: 'Délibération n°2025-42 - Budget 2026',
    ar: 'مداولة رقم 2025-42 - ميزانية 2026',
    en: 'Deliberation No. 2025-42 - Budget 2026',
  },
  'texts.doc1.desc': {
    fr: 'Adoption du budget provincial pour l\'exercice 2026',
    ar: 'اعتماد الميزانية الإقليمية لسنة 2026',
    en: 'Adoption of provincial budget for fiscal year 2026',
  },
  'texts.doc2.title': {
    fr: 'Décision n°2025-15 - Subvention associations',
    ar: 'قرار رقم 2025-15 - إعانات الجمعيات',
    en: 'Decision No. 2025-15 - Association grants',
  },
  'texts.doc2.desc': {
    fr: 'Attribution de subventions aux associations locales',
    ar: 'تخصيص إعانات للجمعيات المحلية',
    en: 'Allocation of grants to local associations',
  },
  'texts.doc3.title': {
    fr: 'Règlement intérieur du Conseil provincial',
    ar: 'النظام الداخلي للمجلس الإقليمي',
    en: 'Internal regulations of the Provincial Council',
  },
  'texts.doc3.desc': {
    fr: 'Règlement régissant le fonctionnement du Conseil',
    ar: 'نظام يحكم عمل المجلس',
    en: 'Regulations governing Council operations',
  },
  'texts.doc4.title': {
    fr: 'Délibération n°2025-38 - Plan de développement',
    ar: 'مداولة رقم 2025-38 - خطة التنمية',
    en: 'Deliberation No. 2025-38 - Development plan',
  },
  'texts.doc4.desc': {
    fr: 'Adoption du plan provincial de développement 2025-2030',
    ar: 'اعتماد خطة التنمية الإقليمية 2025-2030',
    en: 'Adoption of provincial development plan 2025-2030',
  },
  'texts.doc5.title': {
    fr: 'Décision n°2025-12 - Marchés publics',
    ar: 'قرار رقم 2025-12 - الصفقات العمومية',
    en: 'Decision No. 2025-12 - Public contracts',
  },
  'texts.doc5.desc': {
    fr: 'Attribution de marchés pour les infrastructures locales',
    ar: 'تخصيص عقود للبنية التحتية المحلية',
    en: 'Awarding contracts for local infrastructure',
  },
  'texts.doc6.title': {
    fr: 'Délibération n°2025-25 - Fiscalité locale',
    ar: 'مداولة رقم 2025-25 - الضرائب المحلية',
    en: 'Deliberation No. 2025-25 - Local taxation',
  },
  'texts.doc6.desc': {
    fr: 'Fixation des taux de la fiscalité locale pour 2025-2026',
    ar: 'تحديد معدلات الضرائب المحلية 2025-2026',
    en: 'Setting local tax rates for 2025-2026',
  },
  // Gallery page
  'gallery.category.all': {
    fr: 'Toutes',
    ar: 'الكل',
    en: 'All',
  },
  'gallery.category.sessions': {
    fr: 'Sessions',
    ar: 'الدورات',
    en: 'Sessions',
  },
  'gallery.category.visits': {
    fr: 'Visites officielles',
    ar: 'الزيارات الرسمية',
    en: 'Official visits',
  },
  'gallery.category.events': {
    fr: 'Événements',
    ar: 'الفعاليات',
    en: 'Events',
  },
  // Contact page
  'contact.address': {
    fr: 'Adresse',
    ar: 'العنوان',
    en: 'Address',
  },
  'contact.address.value': {
    fr: 'Siège du Conseil Provincial\nQuartier Administratif\nLaï, Province de la Tandjilé\nRépublique du Tchad',
    ar: 'مقر المجلس الإقليمي\nالحي الإداري\nلاي، مقاطعة تندجيلي\nجمهورية تشاد',
    en: 'Provincial Council Headquarters\nAdministrative Quarter\nLaï, Tandjilé Province\nRepublic of Chad',
  },
  'contact.phone': {
    fr: 'Téléphone',
    ar: 'الهاتف',
    en: 'Phone',
  },
  'contact.phone.placeholder': {
    fr: '+235 XX XX XX XX',
    ar: '+235 XX XX XX XX',
    en: '+235 XX XX XX XX',
  },
  'contact.email': {
    fr: 'Email',
    ar: 'البريد الإلكتروني',
    en: 'Email',
  },
  'contact.hours': {
    fr: 'Horaires d\'ouverture',
    ar: 'ساعات العمل',
    en: 'Opening Hours',
  },
  'contact.hours.weekdays': {
    fr: 'Lundi - Vendredi : 8h00 - 16h00',
    ar: 'الإثنين - الجمعة: 8:00 - 16:00',
    en: 'Monday - Friday: 8:00 AM - 4:00 PM',
  },
  'contact.hours.saturday': {
    fr: 'Samedi : 8h00 - 12h00',
    ar: 'السبت: 8:00 - 12:00',
    en: 'Saturday: 8:00 AM - 12:00 PM',
  },
  'contact.hours.sunday': {
    fr: 'Dimanche : Fermé',
    ar: 'الأحد: مغلق',
    en: 'Sunday: Closed',
  },
  'contact.form.title': {
    fr: 'Envoyez-nous un message',
    ar: 'أرسل لنا رسالة',
    en: 'Send us a message',
  },
  'contact.form.desc': {
    fr: 'Remplissez le formulaire ci-dessous et nous vous répondrons dans les meilleurs délais.',
    ar: 'املأ النموذج أدناه وسنرد عليك في أقرب وقت ممكن.',
    en: 'Fill out the form below and we will respond as soon as possible.',
  },
  'contact.form.name': {
    fr: 'Nom complet',
    ar: 'الاسم الكامل',
    en: 'Full name',
  },
  'contact.form.email': {
    fr: 'Email',
    ar: 'البريد الإلكتروني',
    en: 'Email',
  },
  'contact.form.phone': {
    fr: 'Téléphone',
    ar: 'الهاتف',
    en: 'Phone',
  },
  'contact.form.subject': {
    fr: 'Objet',
    ar: 'الموضوع',
    en: 'Subject',
  },
  'contact.form.message': {
    fr: 'Message',
    ar: 'الرسالة',
    en: 'Message',
  },
  'contact.form.submit': {
    fr: 'Envoyer le message',
    ar: 'إرسال الرسالة',
    en: 'Send message',
  },
  'contact.form.success': {
    fr: 'Votre message a été envoyé. Nous vous répondrons dans les plus brefs délais.',
    ar: 'تم إرسال رسالتك. سنرد عليك في أقرب وقت ممكن.',
    en: 'Your message has been sent. We will respond as soon as possible.',
  },
  'contact.council.desc': {
    fr: 'Organe délibérant au service de la gouvernance locale et de la décentralisation.',
    ar: 'هيئة تداولية في خدمة الحوكمة المحلية واللامركزية.',
    en: 'Deliberative body serving local governance and decentralization.',
  },
  // News page
  'news.all': {
    fr: 'Toutes les actualités',
    ar: 'جميع الأخبار',
    en: 'All news',
  },
  'news.back': {
    fr: 'Retour aux actualités',
    ar: 'العودة إلى الأخبار',
    en: 'Back to news',
  },
  'news.share': {
    fr: 'Partager cet article',
    ar: 'مشاركة هذا المقال',
    en: 'Share this article',
  },
  'news.related': {
    fr: 'Articles connexes',
    ar: 'مقالات ذات صلة',
    en: 'Related articles',
  },
  'news.stay.informed': {
    fr: 'Restez informé',
    ar: 'ابق على اطلاع',
    en: 'Stay informed',
  },
  'news.stay.informed.desc': {
    fr: 'Suivez les actualités du Conseil provincial de la Tandjilé.',
    ar: 'تابع أخبار المجلس الإقليمي لتندجيلي.',
    en: 'Follow the news of the Provincial Council of Tandjilé.',
  },
  'news.contact.us': {
    fr: 'Nous contacter',
    ar: 'اتصل بنا',
    en: 'Contact us',
  },
  // News articles
  'news.article1.title': {
    fr: 'Session ordinaire du Conseil provincial - Janvier 2026',
    ar: 'الدورة العادية للمجلس الإقليمي - يناير 2026',
    en: 'Ordinary session of Provincial Council - January 2026',
  },
  'news.article1.excerpt': {
    fr: 'Le Conseil provincial de la Tandjilé s\'est réuni pour sa session ordinaire du premier trimestre 2026. Les conseillers ont examiné plusieurs dossiers importants concernant le développement de la province.',
    ar: 'اجتمع المجلس الإقليمي لتندجيلي في دورته العادية للربع الأول من 2026. درس المستشارون عدة ملفات مهمة تتعلق بتنمية المقاطعة.',
    en: 'The Provincial Council of Tandjilé met for its ordinary session of Q1 2026. Councilors examined several important files concerning the development of the province.',
  },
  'news.article1.date': {
    fr: '10 Janvier 2026',
    ar: '10 يناير 2026',
    en: 'January 10, 2026',
  },
  'news.article2.title': {
    fr: 'Visite officielle du Gouverneur au siège du Conseil',
    ar: 'زيارة رسمية للوالي لمقر المجلس',
    en: 'Official visit of the Governor to Council headquarters',
  },
  'news.article2.excerpt': {
    fr: 'Le Gouverneur de la province de la Tandjilé a effectué une visite de travail au siège du Conseil provincial. Cette rencontre a permis de faire le point sur les projets en cours.',
    ar: 'قام والي مقاطعة تندجيلي بزيارة عمل إلى مقر المجلس الإقليمي. أتاح هذا اللقاء مراجعة المشاريع الجارية.',
    en: 'The Governor of Tandjilé Province made a working visit to the Provincial Council headquarters. This meeting allowed reviewing ongoing projects.',
  },
  'news.article2.date': {
    fr: '5 Janvier 2026',
    ar: '5 يناير 2026',
    en: 'January 5, 2026',
  },
  'news.article3.title': {
    fr: 'Adoption du budget provincial pour l\'exercice 2026',
    ar: 'اعتماد ميزانية المقاطعة للسنة المالية 2026',
    en: 'Adoption of provincial budget for fiscal year 2026',
  },
  'news.article3.excerpt': {
    fr: 'Les conseillers provinciaux ont adopté à l\'unanimité le budget de la province pour l\'exercice 2026. Ce budget prévoit d\'importants investissements dans les infrastructures.',
    ar: 'اعتمد المستشارون الإقليميون بالإجماع ميزانية المقاطعة للسنة المالية 2026. تتضمن هذه الميزانية استثمارات كبيرة في البنية التحتية.',
    en: 'Provincial councilors unanimously adopted the province\'s budget for fiscal year 2026. This budget includes significant infrastructure investments.',
  },
  'news.article3.date': {
    fr: '28 Décembre 2025',
    ar: '28 ديسمبر 2025',
    en: 'December 28, 2025',
  },
  'news.article4.title': {
    fr: 'Lancement du programme de développement rural',
    ar: 'إطلاق برنامج التنمية الريفية',
    en: 'Launch of rural development program',
  },
  'news.article4.excerpt': {
    fr: 'Le Conseil provincial a officiellement lancé son nouveau programme de développement rural visant à améliorer les conditions de vie des populations des zones rurales.',
    ar: 'أطلق المجلس الإقليمي رسمياً برنامجه الجديد للتنمية الريفية الهادف إلى تحسين ظروف معيشة سكان المناطق الريفية.',
    en: 'The Provincial Council officially launched its new rural development program aimed at improving living conditions for rural populations.',
  },
  'news.article4.date': {
    fr: '15 Décembre 2025',
    ar: '15 ديسمبر 2025',
    en: 'December 15, 2025',
  },
  'news.article5.title': {
    fr: 'Signature de partenariats avec les communes',
    ar: 'توقيع شراكات مع البلديات',
    en: 'Signing partnerships with municipalities',
  },
  'news.article5.excerpt': {
    fr: 'Le Président du Conseil provincial a signé plusieurs conventions de partenariat avec les communes de la province pour renforcer la coopération intercommunale.',
    ar: 'وقع رئيس المجلس الإقليمي عدة اتفاقيات شراكة مع بلديات المقاطعة لتعزيز التعاون بين البلديات.',
    en: 'The President of the Provincial Council signed several partnership agreements with the province\'s municipalities to strengthen inter-municipal cooperation.',
  },
  'news.article5.date': {
    fr: '1 Décembre 2025',
    ar: '1 ديسمبر 2025',
    en: 'December 1, 2025',
  },
  'news.article6.title': {
    fr: 'Journée portes ouvertes du Conseil provincial',
    ar: 'يوم الأبواب المفتوحة للمجلس الإقليمي',
    en: 'Provincial Council open day',
  },
  'news.article6.excerpt': {
    fr: 'Dans le cadre de la promotion de la transparence, le Conseil provincial a organisé une journée portes ouvertes pour permettre aux citoyens de mieux connaître l\'institution.',
    ar: 'في إطار تعزيز الشفافية، نظم المجلس الإقليمي يوماً للأبواب المفتوحة لتمكين المواطنين من التعرف أكثر على المؤسسة.',
    en: 'As part of promoting transparency, the Provincial Council organized an open day to allow citizens to better know the institution.',
  },
  'news.article6.date': {
    fr: '20 Novembre 2025',
    ar: '20 نوفمبر 2025',
    en: 'November 20, 2025',
  },
  // News categories
  'news.category.sessions': {
    fr: 'Sessions',
    ar: 'الدورات',
    en: 'Sessions',
  },
  'news.category.official': {
    fr: 'Officiel',
    ar: 'رسمي',
    en: 'Official',
  },
  'news.category.decisions': {
    fr: 'Décisions',
    ar: 'قرارات',
    en: 'Decisions',
  },
  'news.category.development': {
    fr: 'Développement',
    ar: 'تنمية',
    en: 'Development',
  },
  'news.category.partnerships': {
    fr: 'Partenariats',
    ar: 'شراكات',
    en: 'Partnerships',
  },
  'news.category.events': {
    fr: 'Événements',
    ar: 'فعاليات',
    en: 'Events',
  },
  // Common
  'common.readmore': {
    fr: 'En savoir plus',
    ar: 'اقرأ المزيد',
    en: 'Read more',
  },
  'common.seeall': {
    fr: 'Voir tout',
    ar: 'عرض الكل',
    en: 'See all',
  },
  'common.placeholder.name': {
    fr: '[Nom à compléter]',
    ar: '[الاسم للاستكمال]',
    en: '[Name to be completed]',
  },
  // 404 page
  'error.404.title': {
    fr: '404',
    ar: '404',
    en: '404',
  },
  'error.404.message': {
    fr: 'Oups ! Page non trouvée',
    ar: 'عفواً! الصفحة غير موجودة',
    en: 'Oops! Page not found',
  },
  'error.404.link': {
    fr: 'Retour à l\'accueil',
    ar: 'العودة إلى الصفحة الرئيسية',
    en: 'Return to Home',
  },
  // President Welcome Section
  'president.name': {
    fr: 'YAOUGUE MALLET',
    ar: 'ياوغي مالي',
    en: 'YAOUGUE MALLET',
  },
  'president.role': {
    fr: 'Président du Conseil Provincial de la Tandjilé',
    ar: 'رئيس المجلس الإقليمي لتندجيلي',
    en: 'President of the Provincial Council of Tandjilé',
  },
  'president.welcome.badge': {
    fr: 'Mot du Président',
    ar: 'كلمة الرئيس',
    en: 'Message from the President',
  },
  'president.welcome.title': {
    fr: 'Bienvenue au Conseil Provincial de la Tandjilé',
    ar: 'مرحباً بكم في المجلس الإقليمي لتندجيلي',
    en: 'Welcome to the Provincial Council of Tandjilé',
  },
  'president.welcome.message': {
    fr: 'La Tandjilé n\'attend pas l\'avenir : elle le construit. Ce site est l\'expression d\'une gouvernance ouverte, engagée et orientée résultats. Ensemble, faisons de notre province un territoire d\'action, de confiance et d\'opportunités.',
    ar: 'تندجيلي لا تنتظر المستقبل: إنها تبنيه. هذا الموقع هو تعبير عن حوكمة منفتحة وملتزمة وموجهة نحو النتائج. معاً، لنجعل من مقاطعتنا أرض عمل وثقة وفرص.',
    en: 'Tandjilé doesn\'t wait for the future: it builds it. This website is the expression of open, committed and results-oriented governance. Together, let\'s make our province a territory of action, trust and opportunities.',
  },
  'president.biography.title': {
    fr: 'Biographie du Président du Conseil provincial de la Tandjilé',
    ar: 'السيرة الذاتية لرئيس المجلس الإقليمي لتندجيلي',
    en: 'Biography of the President of the Provincial Council of Tandjilé',
  },
  'president.biography.content': {
    fr: 'Juriste de formation, le Président du Conseil provincial de la Tandjilé est un haut cadre de l\'administration publique dont le parcours illustre une parfaite maîtrise des rouages de l\'État et un engagement constant au service de l\'intérêt général.\n\nTout au long de sa carrière, il a occupé plusieurs fonctions stratégiques au sein de l\'administration tchadienne, aussi bien au niveau central que territorial. Il a notamment exercé les responsabilités de Directeur au ministère en charge des Droits, puis au ministère de l\'Administration du Territoire, où il a contribué à la coordination administrative et au pilotage de politiques publiques sensibles.\n\nSon expérience de terrain s\'est renforcée par sa nomination en qualité de Préfet du département de Kobé, fonction dans laquelle il a assuré la représentation de l\'État, le maintien de l\'ordre public, la cohésion sociale et la mise en œuvre des politiques gouvernementales au niveau local.\n\nPar ailleurs, il a servi à l\'Inspection générale d\'État en tant que Contrôleur, participant aux missions de contrôle, d\'audit et de bonne gouvernance des services publics. Il a également travaillé au Secrétariat général du Gouvernement, institution clé dans la coordination de l\'action gouvernementale, ainsi qu\'au Service du contentieux de l\'État, où il a contribué à la défense des intérêts juridiques de l\'État.\n\nAu ministère de la Justice, précisément à la Direction de la législation, il a pris part à l\'élaboration, à l\'analyse et à l\'amélioration des textes juridiques encadrant la vie institutionnelle et sociale du pays. Il a enfin assumé la fonction de Point focal du Conseil National de Lutte contre le Sida (CNLS), traduisant son engagement dans les politiques publiques de santé et de protection sociale.\n\nCe parcours riche, transversal et profondément institutionnel fait de lui un dirigeant expérimenté, rigoureux et proche des réalités administratives, territoriales et humaines de la province de la Tandjilé.',
    ar: 'حقوقي التكوين، رئيس المجلس الإقليمي لتندجيلي هو إطار سام في الإدارة العامة يعكس مساره إتقاناً تاماً لآليات الدولة والتزاماً دائماً بخدمة المصلحة العامة.\n\nطوال مسيرته المهنية، شغل عدة مناصب استراتيجية في الإدارة التشادية، سواء على المستوى المركزي أو الإقليمي. تولى مسؤوليات مدير في وزارة الحقوق، ثم في وزارة الإدارة الإقليمية، حيث ساهم في التنسيق الإداري وإدارة السياسات العامة الحساسة.\n\nتعززت خبرته الميدانية من خلال تعيينه محافظاً لقسم كوبي، حيث ضمن تمثيل الدولة والحفاظ على النظام العام والتماسك الاجتماعي وتنفيذ السياسات الحكومية محلياً.\n\nكما خدم في المفتشية العامة للدولة كمراقب، مشاركاً في مهام الرقابة والتدقيق والحوكمة الرشيدة للخدمات العامة. عمل أيضاً في الأمانة العامة للحكومة ودائرة منازعات الدولة.\n\nفي وزارة العدل، وتحديداً في مديرية التشريع، شارك في إعداد وتحليل وتحسين النصوص القانونية. كما شغل منصب المنسق الوطني للمجلس الوطني لمكافحة الإيدز.\n\nهذا المسار الغني والمتنوع يجعل منه قائداً متمرساً وصارماً وقريباً من الواقع الإداري والإقليمي والإنساني لمقاطعة تندجيلي.',
    en: 'A trained lawyer, the President of the Provincial Council of Tandjilé is a senior public administration executive whose career path illustrates a perfect mastery of state mechanisms and a constant commitment to serving the public interest.\n\nThroughout his career, he has held several strategic positions within the Chadian administration, both at central and territorial levels. He notably served as Director at the Ministry of Rights, then at the Ministry of Territorial Administration, where he contributed to administrative coordination and the management of sensitive public policies.\n\nHis field experience was strengthened by his appointment as Prefect of the Kobé department, where he ensured state representation, maintenance of public order, social cohesion and the implementation of government policies at the local level.\n\nFurthermore, he served at the State General Inspectorate as a Controller, participating in control, audit and good governance missions for public services. He also worked at the General Secretariat of the Government, a key institution in coordinating government action, as well as at the State Litigation Department, where he contributed to defending the State\'s legal interests.\n\nAt the Ministry of Justice, specifically at the Legislation Directorate, he participated in the development, analysis and improvement of legal texts governing the institutional and social life of the country. He finally served as Focal Point for the National Council for the Fight against AIDS (CNLS), reflecting his commitment to public health and social protection policies.\n\nThis rich, cross-cutting and deeply institutional career path makes him an experienced, rigorous leader who is close to the administrative, territorial and human realities of Tandjilé province.',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      <div dir={isRTL ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
