export type Lang = 'fr' | 'ar';

export const WHATSAPP_NUMBER = '213555123456';

export const CONTACT = {
  phoneDisplay: '+213 555 12 34 56',
  instagram: 'https://instagram.com/maisonsafia.alger',
  mapsEmbed:
    'https://www.google.com/maps?q=D%C3%A9ly%20Ibrahim%2C%20Alger%2C%20Alg%C3%A9rie&output=embed',
  mapsLink: 'https://www.google.com/maps?q=D%C3%A9ly+Ibrahim,+Alger',
};

export const translations = {
  fr: {
    nav: {
      soins: 'Soins',
      laser: 'Laser',
      tarifs: 'Tarifs',
      galerie: 'Galerie',
      contact: 'Contact',
      reserver: 'Réserver',
    },
    hero: {
      title: 'Votre beauté, en toute confiance.',
      subtitle: 'Épilation laser, soins du visage et du corps à Dély Ibrahim, Alger.',
      ctaWhatsapp: 'Réserver sur WhatsApp',
      ctaTarifs: 'Voir les tarifs',
      imageAlt: 'Ambiance apaisante de l’institut Maison Safia',
    },
    univers: {
      title: 'Nos univers',
      subtitle:
        'Quatre savoir-faire, une même exigence : vous recevoir dans un cadre calme, discret et impeccable.',
      items: [
        {
          title: 'Épilation laser',
          desc: 'Laser diode dernière génération pour une peau douce et durablement nette, adaptée à tous les types de peau.',
          alt: 'Séance d’épilation laser',
        },
        {
          title: 'Soins du visage',
          desc: 'Nettoyage de peau, Hydrafacial, peeling doux et microneedling pour révéler l’éclat naturel de votre peau.',
          alt: 'Soin du visage en cours',
        },
        {
          title: 'Soins du corps & hammam',
          desc: 'Gommage, massages relaxants et pressothérapie dans un espace privé dédié à votre détente.',
          alt: 'Espace hammam et soins du corps',
        },
        {
          title: 'Mains, pieds & regard',
          desc: 'Manucure, pédicure, extensions de cils et restructuration des sourcils pour une finition parfaite.',
          alt: 'Manucure soignée',
        },
      ],
    },
    laser: {
      title: 'L’épilation laser, en toute sérénité',
      subtitle:
        'Un protocole rigoureux, des praticiennes formées et une technologie de référence : voilà notre définition de la confiance.',
      args: [
        { title: 'Laser diode dernière génération', desc: 'Une technologie efficace et confortable, qui respecte l’épiderme.' },
        { title: 'Adapté à tous les types de peau', desc: 'Réglages personnalisés selon votre carnation et votre pilosité.' },
        { title: 'Praticiennes formées', desc: 'Des gestes maîtrisés, un diagnostic attentif avant chaque séance.' },
        { title: 'Hygiène stricte', desc: 'Matériel désinfecté après chaque cliente, linge et cabines impeccables.' },
      ],
      priceTitle: 'Tarifs par zone',
      priceSubtitle: 'Séance unitaire, sur diagnostic gratuit.',
      prices: [
        { zone: 'Aisselles', price: '5 000 DA' },
        { zone: 'Maillot', price: '8 000 DA' },
        { zone: 'Visage', price: '6 000 DA' },
        { zone: 'Demi-jambes', price: '10 000 DA' },
        { zone: 'Jambes complètes', price: '18 000 DA' },
        { zone: 'Corps complet', price: '35 000 DA' },
      ],
      offer: '6 séances au prix de 5',
      offerDesc:
        'Profitez d’une séance offerte en choisissant un forfait complet : le meilleur chemin vers un résultat durable.',
    },
    tarifs: {
      title: 'Nos tarifs',
      subtitle: 'Des prestations claires, sans surprise. Diagnostic et devis toujours gratuits.',
      tabs: ['Visage', 'Corps', 'Mains / Pieds / Regard'],
      groups: [
        [
          { name: 'Nettoyage de peau', price: '4 500 DA' },
          { name: 'Hydrafacial', price: '9 000 DA' },
          { name: 'Peeling doux', price: '7 000 DA' },
          { name: 'Microneedling', price: '12 000 DA' },
        ],
        [
          { name: 'Gommage hammam', price: '3 500 DA' },
          { name: 'Massage relaxant 60 min', price: '6 000 DA' },
          { name: 'Pressothérapie', price: '3 000 DA' },
        ],
        [
          { name: 'Manucure semi-permanente', price: '2 500 DA' },
          { name: 'Pédicure', price: '3 000 DA' },
          { name: 'Extensions de cils', price: '5 000 DA' },
          { name: 'Restructuration sourcils', price: '1 500 DA' },
        ],
      ],
    },
    mariee: {
      label: 'Rituel Mariée',
      title: 'Un moment unique, avant le grand jour',
      includes: 'Le rituel comprend',
      items: ['Séance hammam et gommage', 'Soin du visage sur mesure', 'Manucure', 'Pédicure', 'Massage relaxant'],
      price: '45 000 DA',
      cta: 'Demander un devis',
      desc: 'Une demi-journée rien que pour vous, dans notre espace privé, pour aborder vos noces détendue et rayonnante.',
    },
    pourquoi: {
      title: 'Pourquoi Maison Safia',
      items: [
        { title: 'Hygiène irréprochable', desc: 'Protocole de désinfection strict après chaque prestation.' },
        { title: 'Équipe diplômée', desc: 'Des esthéticiennes formées et régulièrement recyclées.' },
        { title: 'Produits dermo-cosmétiques', desc: 'Des marques reconnues, respectueuses des peaux sensibles.' },
        { title: 'Cadre calme et privé', desc: 'Des cabines individuelles, loin de l’agitation.' },
      ],
    },
    galerie: {
      title: 'La galerie',
      subtitle: 'Un aperçu de l’ambiance de l’institut.',
      close: 'Fermer',
      alts: [
        'Accueil de l’institut',
        'Cabine de soin',
        'Détail de décoration',
        'Espace hammam',
        'Soin du visage',
        'Ambiance détente',
      ],
      note: 'Photos de l’institut à venir — ces visuels seront remplacés par nos propres clichés.',
    },
    avis: {
      title: 'Elles nous font confiance',
      items: [
        {
          name: 'Nesrine',
          text: 'Un accueil adorable et un résultat laser au-delà de mes attentes. Tout est expliqué, tout est propre, on se sent en confiance dès la porte franchie.',
        },
        {
          name: 'Lydia',
          text: 'Le soin du visage était un pur moment de détente. Ma peau n’a jamais été aussi nette. Je recommande les yeux fermés.',
        },
        {
          name: 'Amel',
          text: 'J’ai préparé mon mariage avec le rituel mariée : hammam, soin, manucure… Tout était parfait, du début à la fin.',
        },
      ],
    },
    resa: {
      title: 'Réserver votre soin',
      subtitle: 'Remplissez ce court formulaire : votre demande s’ouvre directement dans WhatsApp, nous vous répondons rapidement.',
      name: 'Nom et prénom',
      namePh: 'Votre nom',
      phone: 'Téléphone',
      phonePh: 'Votre numéro',
      care: 'Soin souhaité',
      cares: ['Épilation laser', 'Soin du visage', 'Soins du corps & hammam', 'Mains, pieds & regard', 'Rituel Mariée'],
      day: 'Jour préféré',
      submit: 'Envoyer sur WhatsApp',
      errors: {
        name: 'Merci d’indiquer votre nom.',
        phone: 'Merci d’indiquer un numéro valide.',
        care: 'Merci de choisir un soin.',
      },
    },
    contact: {
      title: 'Nous trouver',
      addressLabel: 'Adresse',
      address: 'Dély Ibrahim, Alger, Algérie',
      hoursLabel: 'Horaires',
      hours1: 'Samedi – Jeudi : 10h – 19h',
      hours2: 'Vendredi : 14h – 19h',
      phoneLabel: 'Téléphone',
      instagramLabel: 'Instagram',
      followUs: 'Suivez-nous',
      mapsTitle: 'Carte de Dély Ibrahim, Alger',
    },
    footer: {
      tagline: 'Institut de beauté et centre laser à Dély Ibrahim, Alger.',
      rights: 'Tous droits réservés.',
      madeIn: 'Alger',
    },
    whatsappFloat: 'Écrire sur WhatsApp',
  },

  ar: {
    nav: {
      soins: 'العنايات',
      laser: 'الليزر',
      tarifs: 'الأسعار',
      galerie: 'المعرض',
      contact: 'اتصل بنا',
      reserver: 'احجزي',
    },
    hero: {
      title: 'جمالكِ، بكل ثقة.',
      subtitle: 'إزالة الشعر بالليزر، العناية بالوجه والجسم في دالي إبراهيم، الجزائر العاصمة.',
      ctaWhatsapp: 'احجزي عبر واتساب',
      ctaTarifs: 'اطلعي على الأسعار',
      imageAlt: 'أجواء هادئة في معهد ميسون صافية',
    },
    univers: {
      title: 'عوالمنا',
      subtitle: 'أربعة اختصاصات، وهدوء واحد: استقبالكم في مكان هادئ، خاص ومثالي.',
      items: [
        {
          title: 'إزالة الشعر بالليزر',
          desc: 'ليزر ديود من أحدث جيل لبشرة ناعمة ونظيفة بشكل دائم، مناسب لجميع أنواع البشرة.',
          alt: 'جلسة إزالة الشعر بالليزر',
        },
        {
          title: 'العناية بالوجه',
          desc: 'تنظيف عميق للبشرة، هايدرافيشل، تقشير لطيف وميكرونيدلينغ لإشراقة طبيعية لبشرتك.',
          alt: 'جلسة عناية بالوجه',
        },
        {
          title: 'العناية بالجسم والحمّام',
          desc: 'تقشير، مساج مريح وضغط تصريف في فضاء خاص مخصص لاسترخائكم.',
          alt: 'فضاء الحمّام والعناية بالجسم',
        },
        {
          title: 'اليدين، القدمان والنظرة',
          desc: 'مانيكير، باديكير، تركيب رموش وإعادة تشكيل الحواجب للمسة نهائية مثالية.',
          alt: 'مانيكير أنيق',
        },
      ],
    },
    laser: {
      title: 'إزالة الشعر بالليزر، بكل راحة بال',
      subtitle: 'بروتوكول دقيق، ممارسات مدرّبة وتقنية مرجعية: هذا هو مفهومنا للثقة.',
      args: [
        { title: 'ليزر ديود من أحدث جيل', desc: 'تقنية فعّالة ومريحة تحترم البشرة.' },
        { title: 'مناسب لجميع أنواع البشرة', desc: 'إعدادات مخصصة حسب لون بشرتك وكثافة شعرك.' },
        { title: 'ممارسات مدرّبة', desc: 'أيادٍ ماهرة وفحص دقيق قبل كل جلسة.' },
        { title: 'نظافة صارمة', desc: 'تعقيم المعدات بعد كل زائرة، وأقمشة وأماكن نظيفة تمامًا.' },
      ],
      priceTitle: 'الأسعار حسب المنطقة',
      priceSubtitle: 'جلسة واحدة، بعد تشخيص مجاني.',
      prices: [
        { zone: 'الإبطين', price: '5 000 دج' },
        { zone: 'منطقة البكيني', price: '8 000 دج' },
        { zone: 'الوجه', price: '6 000 دج' },
        { zone: 'نصف الساقين', price: '10 000 دج' },
        { zone: 'الساقان كاملتان', price: '18 000 دج' },
        { zone: 'الجسم كامل', price: '35 000 دج' },
      ],
      offer: '6 جلسات بثمن 5',
      offerDesc: 'استفيدي من جلسة مجانية باختيار باقة كاملة: أفضل طريق نحو نتيجة تدوم.',
    },
    tarifs: {
      title: 'أسعارنا',
      subtitle: 'خدمات واضحة بلا مفاجآت. التشخيص والعرض مجانيان دائمًا.',
      tabs: ['الوجه', 'الجسم', 'اليدين / القدمان / النظرة'],
      groups: [
        [
          { name: 'تنظيف البشرة', price: '4 500 دج' },
          { name: 'هايدرافيشل', price: '9 000 دج' },
          { name: 'تقشير لطيف', price: '7 000 دج' },
          { name: 'ميكرونيدلينغ', price: '12 000 دج' },
        ],
        [
          { name: 'تقشير الحمّام', price: '3 500 دج' },
          { name: 'مساج استرخائي 60 دقيقة', price: '6 000 دج' },
          { name: 'العلاج بالضغط', price: '3 000 دج' },
        ],
        [
          { name: 'مانيكير شبه دائم', price: '2 500 دج' },
          { name: 'باديكير', price: '3 000 دج' },
          { name: 'تركيب رموش', price: '5 000 دج' },
          { name: 'إعادة تشكيل الحواجب', price: '1 500 دج' },
        ],
      ],
    },
    mariee: {
      label: 'طقوس العروس',
      title: 'لحظة فريدة قبل اليوم الكبير',
      includes: 'الطقوس تشمل',
      items: ['جلسة حمّام وتقشير', 'عناية مخصصة بالوجه', 'مانيكير', 'باديكير', 'مساج استرخائي'],
      price: '45 000 دج',
      cta: 'اطلبي عرض سعر',
      desc: 'نصف يوم خاص بكِ وحدك في فضائنا الخاص، لتعيشي يوم زفافك بهدوء وإشراق.',
    },
    pourquoi: {
      title: 'لماذا ميسون صافية',
      items: [
        { title: 'نظافة لا تشوبها شائبة', desc: 'بروتوكول تعقيم صارم بعد كل خدمة.' },
        { title: 'فريق مؤهل', desc: 'خبيرات تجميل مؤهلات ويحضرن دورات تحديث بانتظام.' },
        { title: 'منتجات ديرمو-تجميل', desc: 'علامات معروفة، لطيفة على البشرة الحساسة.' },
        { title: 'مكان هادئ وخاص', desc: 'غرف فردية، بعيدًا عن صخب المدينة.' },
      ],
    },
    galerie: {
      title: 'المعرض',
      subtitle: 'لمحة عن أجواء المعهد.',
      close: 'إغلاق',
      alts: ['مدخل المعهد', 'غرفة العناية', 'تفاصيل الديكور', 'فضاء الحمّام', 'عناية بالوجه', 'أجواء الاسترخاء'],
      note: 'صور المعهد قريبًا — سيتم استبدال هذه الصور بصورنا الخاصة.',
    },
    avis: {
      title: 'يثقن بنا',
      items: [
        {
          name: 'نسرين',
          text: 'استقبال رائع ونتيجة ليزر تجاوزت توقعاتي. كل شيء مشروح، وكل شيء نظيف، تشعرين بالثقة منذ العتبة الأولى.',
        },
        {
          name: 'ليلى',
          text: 'جلسة العناية بالوجه كانت لحظة استرخاء حقيقية. بشرتي لم تكن يومًا بهذا النقاء. أنصح بها دون تردد.',
        },
        {
          name: 'أمل',
          text: 'حضّرت زفافي مع طقوس العروس: حمّام، عناية، مانيكير… كان كل شيء مثاليًا من البداية إلى النهاية.',
        },
      ],
    },
    resa: {
      title: 'احجزي خدمتك',
      subtitle: 'املئي هذا النموذج القصير: يفتح طلبك مباشرة في واتساب، ونحن نجيبك بسرعة.',
      name: 'الاسم واللقب',
      namePh: 'اسمك',
      phone: 'الهاتف',
      phonePh: 'رقمك',
      care: 'الخدمة المطلوبة',
      cares: ['إزالة الشعر بالليزر', 'العناية بالوجه', 'العناية بالجسم والحمّام', 'اليدين، القدمان والنظرة', 'طقوس العروس'],
      day: 'اليوم المفضل',
      submit: 'الإرسال عبر واتساب',
      errors: {
        name: 'نرجو كتابة اسمك.',
        phone: 'نرجو كتابة رقم صحيح.',
        care: 'نرجو اختيار خدمة.',
      },
    },
    contact: {
      title: 'مكاننا',
      addressLabel: 'العنوان',
      address: 'دالي إبراهيم، الجزائر العاصمة، الجزائر',
      hoursLabel: 'أوقات العمل',
      hours1: 'السبت – الخميس: 10ص – 7م',
      hours2: 'الجمعة: 2م – 7م',
      phoneLabel: 'الهاتف',
      instagramLabel: 'إنستغرام',
      followUs: 'تابعينا',
      mapsTitle: 'خريطة دالي إبراهيم، الجزائر العاصمة',
    },
    footer: {
      tagline: 'معهد تجميل ومركز ليزر في دالي إبراهيم، الجزائر العاصمة.',
      rights: 'جميع الحقوق محفوظة.',
      madeIn: 'الجزائر العاصمة',
    },
    whatsappFloat: 'راسلينا على واتساب',
  },
};

export type Translations = typeof translations.fr;
