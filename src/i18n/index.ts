export type Locale = "es" | "en" | "fr" | "it" | "pl";
export interface Translation {
  locale: Locale;
  seo: {
    title: string;
    description: string;
  };
  navbar: {
    links: {
      home: string;
      features: string;
      faq: string;
      pricing: string;
      community: string;
      guides: string;
    };
    languageSwitcher: {
      label: string;
      shortLabel: string;
      target: Locale;
      href: string;
    };
    primaryCta: string;
  };
  home: {
    titleLead: string;
    titleAccent: string;
    description: string;
    freeNote: string;
    now: string;
    platformsTitle: string;
    problem: { title: string; description: string };
    // Same order as the hero photos in SimpleHome.astro.
    slides: { search: string; title: string }[];
    // Same order as the example photos in SimpleHome.astro.
    examples: { title: string; description: string; items: string[] };
    stepsTitle: string;
    steps: { title: string; description: string }[];
    why: { title: string; description: string; bullets: string[]; imageAlt: string };
    cta: { title: string; description: string; resellers: string; resellersLink: string };
  };
  features: {
    title: string;
    description: string;
    features: { title: string; description: string }[];
  };
  pricing: {
    title: string;
    description: string;
    plans: {
      name: string;
      price: string;
      period?: string;
      annualPrice?: string;
      description: string;
      features: string[];
      ctaLabel: string;
      ctaHref: string;
      badge?: string;
    }[];
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
  community: {
    title: string;
    description: string;
    button: string;
  };
  guides: {
    title: string;
    description: string;
    eyebrow: string;
    emptyMessage: string;
    cardLabel: string;
    viewGuide: string;
  };
  footer: {
    tagline: string;
    productTitle: string;
    legalTitle: string;
    legal: { label: string; href?: string }[];
    contactEmailLabel: string;
    socials: { label: string; href: string }[];
    rights: string;
  };
}

export const locales: Locale[] = ["es", "en", "fr", "it", "pl"];
export const localeLabels: Record<Locale, string> = {
  es: "Espanol",
  en: "English",
  fr: "Francais",
  it: "Italiano",
  pl: "Polski",
};

export const translations = {
  es: {
    locale: "es",
    seo: {
      title:
        "Vallax — Alertas de Wallapop, Vinted, Milanuncios y Todocolección",
      description:
        "App para iOS y Android que te avisa al instante cuando aparece un anuncio nuevo en Wallapop, Vinted, Milanuncios o Todocolección. Descárgala gratis.",
    },
    navbar: {
      links: {
        home: "Inicio",
        features: "Beneficios",
        faq: "FAQ",
        community: "Comunidad",
        pricing: "Planes",
        guides: "Guías",
      },
      languageSwitcher: {
        label: "English",
        shortLabel: "EN",
        target: "en",
        href: "/en/",
      },
      primaryCta: "Ir a Vallax",
    },
    home: {
      titleLead: "Encuentra lo que buscas de segunda mano,",
      titleAccent: "al precio que quieres",
      description: "Bicis, carritos, sofás, consolas… Dinos qué quieres y cuánto te quieres gastar, y te llega un aviso al móvil en cuanto sale a la venta.",
      freeNote: "Gratis, sin tarjeta",
      now: "ahora",
      platformsTitle: "Mira por ti en",
      problem: {
        title: "Cuatro apps, una sola búsqueda",
        description: "Ya no tienes que repetir la misma búsqueda en cada app, una por una y varias veces al día. Vallax mira en las cuatro a la vez y solo te avisa cuando aparece algo que encaja.",
      },
      slides: [
        {
          search: "Bici de paseo",
          title: "Bici de paseo con cesta",
        },
        {
          search: "Carrito de bebé",
          title: "Carrito con capazo y silla",
        },
        {
          search: "Nintendo Switch",
          title: "Nintendo Switch con mandos",
        },
        {
          search: "Sofá 3 plazas",
          title: "Sofá gris de 3 plazas",
        },
      ],
      examples: {
        title: "Sirve para cualquier cosa de segunda mano",
        description: "Avisos como estos llegan cada día. Lo que buscas tú también puede estar ahí.",
        items: [
          "Chaqueta vaquera amarilla, talla M",
          "Bici infantil de 14 pulgadas",
          "Cámara Pentax K1000 con objetivo",
          "Cafetera de cápsulas",
          "Guitarra eléctrica con funda",
          "Tocadiscos vintage",
          "Patinete infantil con cesta",
          "Mesa redonda con 4 sillas",
        ],
      },
      stepsTitle: "Así de fácil",
      steps: [
        {
          title: "Dinos qué buscas",
          description: "Escribe lo que quieres y cuánto te quieres gastar. Por ejemplo: «carrito de bebé, hasta 100 €».",
        },
        {
          title: "Te llega un aviso",
          description: "En cuanto alguien lo pone a la venta, te llega una notificación al móvil. Sin tener que estar mirando.",
        },
        {
          title: "Lo compras en su app",
          description: "Tocas el aviso y se abre el anuncio en Wallapop, Vinted, Milanuncios o Todocolección. Hablas con quien lo vende y lo compras allí, como siempre.",
        },
      ],
      why: {
        title: "Lo que está bien de precio vuela",
        description: "Cuando algo sale barato, en un rato ya está reservado. Con Vallax te enteras al momento, sin pasarte el día mirando las apps.",
        bullets: [
          "Sin entrar en Wallapop cada cinco minutos",
          "Tú decides el precio máximo, la zona y las palabras que no quieres ver",
          "¿Está bien de precio? La IA lo compara con anuncios parecidos antes de que escribas al vendedor",
        ],
        imageAlt: "Una PlayStation 5 de segunda mano con su mando",
      },
      cta: {
        title: "¿Qué estás buscando?",
        description: "Dínoslo y deja que Vallax mire por ti. Es gratis.",
        resellers: "¿Compras para revender o coleccionas?",
        resellersLink: "Mira el plan Pro",
      },
    },
    features: {
      title: "Tu herramienta de bolsillo para comprar de segunda mano",
      description:
        "Para encontrar lo que buscas sin perder tiempo y sin pagar de más.",
      // Same order as the icons in HomePage.astro: layers, bolt, tune, auto_awesome.
      features: [
        {
          title: "Todas las apps en un sitio",
          description:
            "Wallapop, Vinted, Milanuncios y Todocolección en una sola búsqueda. Sin saltar de una app a otra.",
        },
        {
          title: "Vigila por ti, día y noche",
          description:
            "Deja de refrescar las apps. En cuanto se publica algo que encaja, te llega el aviso al móvil.",
        },
        {
          title: "Solo lo que te interesa",
          description:
            "Pon un precio máximo, tu zona y las palabras que no quieres ver (como «roto» o «para piezas»). Así solo te llega lo que te sirve.",
        },
        {
          title: "¿Está bien de precio?",
          description:
            "Pulsa «¿Cuánto cuesta?» en un aviso y la IA te dice a cuánto se está vendiendo algo parecido, para que no pagues de más.",
        },
      ],
    },
    pricing: {
      title: "Gratis para empezar",
      description: "Con el plan Gratis el aviso te llega 10 minutos después. Si quieres enterarte al instante, pásate a Plus o Pro.",
      plans: [
        {
          name: "Gratis",
          price: "0 €",
          description: "Para cuando buscas algo concreto y no tienes prisa.",
          features: [
            "2 búsquedas activas",
            "Cada búsqueda mira las 4 apps: Wallapop, Vinted, Milanuncios y Todocolección",
            "Filtros de precio, zona y palabras a evitar",
            "Avisos 10 min después de publicarse el anuncio",
          ],
          ctaLabel: "Empieza gratis",
          ctaHref: "#download-app",
        },
        {
          name: "Plus",
          price: "3,99 €",
          period: "/ mes",
          annualPrice: "o 29,99 € al año",
          description: "Para buscar varias cosas a la vez y enterarte el primero.",
          features: [
            "5 búsquedas activas",
            "Avisos al instante, en cuanto se publica el anuncio",
            "Búsquedas más afinadas (hasta 15 palabras clave)",
            "Todo lo del plan Gratis",
          ],
          ctaLabel: "Elegir Plus",
          ctaHref: "#download-app",
        },
        {
          name: "Pro",
          price: "11,99 €",
          period: "/ mes",
          annualPrice: "o 99,99 € al año",
          description: "Para quien compra y vende a menudo, coleccionistas y búsquedas avanzadas.",
          features: [
            "Búsquedas ilimitadas",
            "Avisos al instante",
            "Palabras clave ilimitadas",
            "IA incluida: 25.000 tokens al mes",
            "Filtros avanzados con regex",
            "Prueba gratis de 7 días",
          ],
          ctaLabel: "Probar Pro gratis",
          ctaHref: "#download-app",
          badge: "7 días gratis",
        },
      ],
    },
    community: {
      title: "Comunidad",
      description: "Entra para estar al día de las novedades, proponer mejoras y compartir alertas con otros usuarios de Vallax.",
      button: "Unirme en Telegram",
    },
    guides: {
      title: "Guías de configuración",
      description: "Recursos rápidos para sacar el máximo partido a Vallax.",
      eyebrow: "Guías",
      emptyMessage: "Muy pronto añadiremos tutoriales aquí.",
      cardLabel: "Recurso",
      viewGuide: "Ver guía",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          question: "¿Vallax es gratis?",
          answer: "Sí. Puedes descargarla y tener 2 búsquedas activas en las 4 apps sin pagar nada. En el plan Gratis el aviso te llega 10 minutos después de publicarse el anuncio; si quieres enterarte al instante o buscar más cosas a la vez, puedes pasarte a Plus o Pro.",
        },
        {
          question: "¿Tengo que conectar mi cuenta de Wallapop o Vinted?",
          answer: "No. Vallax solo te avisa de los anuncios nuevos. Cuando te interesa uno, lo abres, hablas con el vendedor y lo compras en Wallapop, Vinted, Milanuncios o Todocolección como siempre.",
        },
        {
          question: "¿Me va a llenar el móvil de notificaciones?",
          answer: "No, tú decides. Con el precio máximo, la zona y las palabras que no quieres ver, solo te llega lo que encaja. Además, antes de guardar una búsqueda Vallax te enseña cuántos avisos al día recibirías más o menos.",
        },
        {
          question: "¿Cómo sé si un precio está bien?",
          answer: "Desde cualquier aviso, pulsa «¿Cuánto cuesta?» y la IA busca anuncios parecidos para decirte a cuánto se está vendiendo. Funciona en cualquier plan con tokens de IA: los puedes comprar en packs, canjear con puntos o tenerlos incluidos con Pro.",
        },
        {
          question: "¿Qué diferencia hay entre Plus y Pro?",
          answer: "Plus es para el día a día: 5 búsquedas a la vez y avisos al instante. Pro es para quien busca mucho, como revendedores o coleccionistas: búsquedas ilimitadas, filtros avanzados y 25.000 tokens de IA cada mes. Los dos te avisan en cuanto se publica el anuncio; el plan Gratis, 10 minutos después.",
        },
        {
          question: "¿Puedo conseguir Plus o Pro gratis?",
          answer: "Sí. Ganas 1 punto por cada amigo que use tu código y cree su primera búsqueda. Con 3 puntos canjeas 7 días de Plus, y también hay días de Pro y tokens de IA en la tienda de puntos.",
        },
        {
          question: "¿Qué pasa con mis búsquedas si bajo de plan?",
          answer: "Nunca se borran. Las que no caben en tu nuevo plan se pausan y se reactivan solas si vuelves a subir. También puedes editarlas para que encajen.",
        },
        {
          question: "¿Funciona la ubicación en todas las plataformas?",
          answer: "Wallapop, Milanuncios y Todocolección sí respetan la ubicación. Vinted no ofrece una localización precisa, por lo que seguirás recibiendo anuncios fuera de tu zona incluso si la configuras.",
        },
      ],
    },
    footer: {
      tagline:
        "Encuentra lo que buscas, al precio que quieres. Vallax mira por ti en Wallapop, Vinted, Milanuncios y Todocolección.",
      productTitle: "Producto",
      legalTitle: "Legal",
      legal: [
        {
          label: "Términos de Servicio",
          href: "/docs/condiciones-generales-de-contratacion",
        },
        {
          label: "Política de Privacidad",
          href: "/docs/politica-de-privacidad",
        },
        {
          label: "Política de Cookies",
          href: "/docs/politica-de-cookies",
        },
        { label: "Aviso Legal", href: "/docs/aviso-legal" },
        { label: "Créditos de imágenes", href: "/es/creditos/" },
      ],
      contactEmailLabel: "vallaxdev@gmail.com",
      socials: [
        { label: "Instagram", href: "https://www.instagram.com/vallaxbot/" },
        { label: "YouTube", href: "https://www.youtube.com/@vallax-app/" },
      ],
      rights: "© 2026 Vallax. Todos los derechos reservados.",
    },
  },
  en: {
    locale: "en",
    seo: {
      title:
        "Vallax — Wallapop, Vinted and Milanuncios Alerts",
      description:
        "The iOS and Android app that alerts you as soon as a new listing appears on Wallapop, Vinted, Milanuncios or Todocolección. Download it free.",
    },
    navbar: {
      links: {
        home: "Home",
        features: "Benefits",
        faq: "FAQ",
        community: "Community",
        pricing: "Plans",
        guides: "Guides",
      },
      languageSwitcher: {
        label: "Español",
        shortLabel: "ES",
        target: "es",
        href: "/es/",
      },
      primaryCta: "Launch Vallax",
    },
    home: {
      titleLead: "We'll tell you the moment someone sells",
      titleAccent: "what you're looking for",
      description: "Bikes, strollers, sofas, consoles… Tell us what you want and how much you'd like to spend, and you'll get an alert on your phone as soon as it's up for sale.",
      freeNote: "Free, no card needed",
      now: "now",
      platformsTitle: "Keeps watch on",
      problem: {
        title: "Four apps, one search",
        description: "No more repeating the same search in each app, one by one, several times a day. Vallax checks all four at once and only alerts you when something that fits turns up.",
      },
      slides: [
        {
          search: "City bike",
          title: "City bike with basket",
        },
        {
          search: "Baby stroller",
          title: "Stroller with carrycot and seat",
        },
        {
          search: "Nintendo Switch",
          title: "Nintendo Switch with controllers",
        },
        {
          search: "3-seater sofa",
          title: "Grey 3-seater sofa",
        },
      ],
      examples: {
        title: "It works for anything second-hand",
        description: "Alerts like these arrive every day. What you're after could be next.",
        items: [
          "Yellow denim jacket, size M",
          "14-inch kids' bike",
          "Pentax K1000 camera with lens",
          "Capsule coffee machine",
          "Electric guitar with case",
          "Vintage record player",
          "Kids' scooter with basket",
          "Round table with 4 chairs",
        ],
      },
      stepsTitle: "That easy",
      steps: [
        {
          title: "Tell us what you want",
          description: "Type what you're looking for and how much you want to spend. For example: \"baby stroller, up to €100\".",
        },
        {
          title: "Get an alert",
          description: "As soon as someone puts it up for sale, you get a notification on your phone. No need to keep checking.",
        },
        {
          title: "Buy it in its app",
          description: "Tap the alert and the listing opens in Wallapop, Vinted, Milanuncios or Todocolección. Talk to the seller and buy it there, as usual.",
        },
      ],
      why: {
        title: "Good deals go fast",
        description: "When something is cheap, it's reserved in no time. With Vallax you find out right away, without spending all day checking the apps.",
        bullets: [
          "No more opening Wallapop every five minutes",
          "All four apps at once, in a single alert",
          "You set the maximum price and the area",
        ],
        imageAlt: "A second-hand PlayStation 5 with its controller",
      },
      cta: {
        title: "What are you looking for?",
        description: "Tell us and let Vallax keep watch for you. It's free.",
        resellers: "Buying to resell or collecting?",
        resellersLink: "Check out the Pro plan",
      },
    },
    features: {
      title: "Benefits",
      description: "Everything you need to stay ahead of other buyers.",
      features: [
        {
          title: "Multiplatform",
          description:
            "Wallapop, Vinted, Milanuncios and Todocolección in one place.",
        },
        {
          title: "Instant",
          description:
            "The moment a listing goes live, the alert appears instantly with no delay.",
        },
        {
          title: "Precise",
          description:
            "Use keywords, exclusions, price, and location to find only the listings you're really interested in.",
        },
        {
          title: "Artificial intelligence",
          description:
            "Filter every listing with a plain-language instruction and find out what an item sells for from its photo.",
        },
      ],
    },
    pricing: {
      title: "Free to start",
      description: "On the Free plan, alerts arrive 10 minutes after a listing is posted. If you want to know instantly, switch to Plus or Pro.",
      plans: [
        {
          name: "Free",
          price: "€0",
          description: "For when you're after something specific and aren't in a hurry.",
          features: [
            "2 active searches",
            "Every search checks all 4 apps: Wallapop, Vinted, Milanuncios and Todocolección",
            "Price, area and excluded-word filters",
            "Alerts 10 min after a listing is posted",
          ],
          ctaLabel: "Start free",
          ctaHref: "#download-app",
        },
        {
          name: "Plus",
          price: "€3.99",
          period: "/ month",
          annualPrice: "or €29.99 per year",
          description: "For searching several things at once and being the first to know.",
          features: [
            "5 active searches",
            "Instant alerts, the moment a listing is posted",
            "Sharper searches (up to 15 keywords)",
            "Everything in Free",
          ],
          ctaLabel: "Choose Plus",
          ctaHref: "#download-app",
        },
        {
          name: "Pro",
          price: "€11.99",
          period: "/ month",
          annualPrice: "or €99.99 per year",
          description: "For frequent buyers and sellers, collectors and advanced searches.",
          features: [
            "Unlimited searches",
            "Instant alerts",
            "Unlimited keywords",
            "AI included: 25,000 tokens a month",
            "Advanced regex filters",
            "7-day free trial",
          ],
          ctaLabel: "Try Pro free",
          ctaHref: "#download-app",
          badge: "7 days free",
        },
      ],
    },
    community: {
      title: "Community",
      description: "Join to keep up with what's new, suggest improvements and share alerts with other Vallax users.",
      button: "Join on Telegram",
    },
    guides: {
      title: "Setup guides",
      description: "Quick tutorials to get the most out of Vallax.",
      eyebrow: "Guides",
      emptyMessage: "We’ll share new tutorials here soon.",
      cardLabel: "Resource",
      viewGuide: "Open guide",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          question: "Is Vallax free?",
          answer: "Yes. You can download it and have 2 active searches across all 4 apps without paying anything. On the Free plan, alerts arrive 10 minutes after a listing is posted; if you want to know instantly or search for more things at once, you can switch to Plus or Pro.",
        },
        {
          question: "Do I need to connect my Wallapop or Vinted account?",
          answer: "No. Vallax only alerts you to new listings. When one interests you, you open it, talk to the seller and buy it on Wallapop, Vinted, Milanuncios or Todocolección as usual.",
        },
        {
          question: "Will my phone fill up with notifications?",
          answer: "No, you're in control. With a maximum price, an area and the words you don't want to see, you only get what fits. And before you save a search, Vallax shows you roughly how many alerts a day you'd get.",
        },
        {
          question: "How do I know if a price is good?",
          answer: "From any alert, tap \"How much is it?\" and the AI looks for similar listings to tell you what it's selling for. It works on any plan with AI tokens: buy them in packs, redeem them with points or get them included with Pro.",
        },
        {
          question: "What's the difference between Plus and Pro?",
          answer: "Plus is for everyday use: 5 searches at once and instant alerts. Pro is for people who search a lot, like resellers or collectors: unlimited searches, advanced filters and 25,000 AI tokens every month. Both alert you the moment a listing is posted; the Free plan, 10 minutes later.",
        },
        {
          question: "Can I get Plus or Pro for free?",
          answer: "Yes. You earn 1 point for every friend who uses your code and creates their first search. 3 points get you 7 days of Plus, and the points shop also has days of Pro and AI tokens.",
        },
        {
          question: "What happens to my searches if I downgrade?",
          answer: "They're never deleted. The ones that don't fit your new plan are paused and come back on their own if you upgrade again. You can also edit them so they fit.",
        },
        {
          question: "Does location work on every platform?",
          answer: "Wallapop, Milanuncios and Todocolección respect location. Vinted doesn't provide a precise location, so you'll still get listings outside your area even if you set one.",
        },
      ],
    },
    footer: {
      tagline:
        "Your pocket tool for buying second-hand. We'll tell you the moment what you're looking for shows up.",
      productTitle: "Product",
      legalTitle: "Legal",
      legal: [
        { label: "Terms of Service", href: "/docs/terms-of-service" },
        { label: "Privacy Policy", href: "/docs/privacy-policy" },
        { label: "Cookie Policy", href: "/docs/cookie-policy" },
        { label: "Legal Notice", href: "/docs/legal-notice" },
        { label: "Image credits", href: "/es/creditos/" },
      ],
      contactEmailLabel: "vallaxdev@gmail.com",
      socials: [
        { label: "Instagram", href: "https://www.instagram.com/vallaxbot/" },
        { label: "YouTube", href: "https://www.youtube.com/@vallax-app/" },
      ],
      rights: "© 2026 Vallax. All rights reserved.",
    },
  },
} as Record<Locale, Translation>;

translations.fr = {
  ...translations.en,
  locale: "fr",
  seo: {
    title:
      "Vallax — Alertes Wallapop, Vinted et Milanuncios",
    description:
      "L'app iOS et Android vous avertit dès qu'une annonce paraît sur Wallapop, Vinted, Milanuncios ou Todocolección. Téléchargez-la gratuitement.",
  },
  navbar: {
    ...translations.en.navbar,
    links: {
      home: "Accueil",
      features: "Avantages",
      faq: "FAQ",
      pricing: "Tarifs",
      community: "Communauté",
      guides: "Guides",
    },
    languageSwitcher: {
      label: "Langue",
      shortLabel: "FR",
      target: "fr",
      href: "/fr/",
    },
    primaryCta: "Aller à Vallax",
  },
  home: {
    titleLead: "On vous prévient dès que quelqu'un vend",
    titleAccent: "ce que vous cherchez",
    description: "Vélos, poussettes, canapés, consoles… Dites-nous ce que vous voulez et combien vous voulez dépenser : vous recevez une alerte sur votre téléphone dès que c'est mis en vente.",
    freeNote: "Gratuit, sans carte bancaire",
    now: "maintenant",
    platformsTitle: "Surveille pour vous",
    problem: {
      title: "Quatre applis, une seule recherche",
      description: "Plus besoin de refaire la même recherche dans chaque appli, une par une, plusieurs fois par jour. Vallax surveille les quatre en même temps et ne vous prévient que lorsqu'une annonce vous correspond.",
    },
    slides: [
      {
        search: "Vélo de ville",
        title: "Vélo de ville avec panier",
      },
      {
        search: "Poussette",
        title: "Poussette avec nacelle et siège",
      },
      {
        search: "Nintendo Switch",
        title: "Nintendo Switch avec manettes",
      },
      {
        search: "Canapé 3 places",
        title: "Canapé gris 3 places",
      },
    ],
    examples: {
      title: "Ça marche pour tout ce qui se vend d'occasion",
      description: "Des alertes comme celles-ci arrivent chaque jour. Ce que vous cherchez pourrait être le prochain.",
      items: [
        "Veste en jean jaune, taille M",
        "Vélo enfant 14 pouces",
        "Appareil photo Pentax K1000 avec objectif",
        "Machine à café à capsules",
        "Guitare électrique avec housse",
        "Platine vinyle vintage",
        "Trottinette enfant avec panier",
        "Table ronde avec 4 chaises",
      ],
    },
    stepsTitle: "Aussi simple que ça",
    steps: [
      {
        title: "Dites-nous ce que vous cherchez",
        description: "Écrivez ce que vous voulez et combien vous voulez dépenser. Par exemple : « poussette, jusqu'à 100 € ».",
      },
      {
        title: "Vous recevez une alerte",
        description: "Dès que quelqu'un le met en vente, vous recevez une notification sur votre téléphone. Plus besoin de surveiller.",
      },
      {
        title: "Vous achetez sur son appli",
        description: "Touchez l'alerte et l'annonce s'ouvre sur Wallapop, Vinted, Milanuncios ou Todocolección. Vous discutez avec le vendeur et achetez là-bas, comme d'habitude.",
      },
    ],
    why: {
      title: "Les bonnes affaires partent vite",
      description: "Quand quelque chose est bon marché, il est réservé en un rien de temps. Avec Vallax, vous le savez tout de suite, sans passer la journée sur les applis.",
      bullets: [
        "Plus besoin d'ouvrir Wallapop toutes les cinq minutes",
        "Les quatre applis à la fois, dans une seule alerte",
        "Vous choisissez le prix maximum et la zone",
      ],
      imageAlt: "Une PlayStation 5 d'occasion avec sa manette",
    },
    cta: {
      title: "Que cherchez-vous ?",
      description: "Dites-le-nous et laissez Vallax surveiller pour vous. C'est gratuit.",
      resellers: "Vous achetez pour revendre ou vous collectionnez ?",
      resellersLink: "Découvrez le plan Pro",
    },
  },
  features: {
    title: "Pourquoi utiliser Vallax",
    description:
      "Tout ce qu'il faut pour rester en avance sur les autres acheteurs.",
    features: [
      {
        title: "Multi-plateforme",
        description:
          "Wallapop, Vinted, Milanuncios et Todocolección au meme endroit.",
      },
      {
        title: "Instantane",
        description:
          "Quand une annonce est publiee, l'alerte apparait tout de suite sans attente.",
      },
      {
        title: "Precis",
        description: "Filtrez par mots-cles, exclusions, prix et localisation.",
      },
      {
        title: "Intelligence artificielle",
        description:
          "Filtrez chaque annonce avec une instruction en langage naturel et découvrez à quel prix se vend un article à partir de sa photo.",
      },
    ],
  },
  pricing: {
    title: "Gratuit pour commencer",
    description: "Avec le plan Gratuit, l'alerte arrive 10 minutes après la publication. Pour être averti instantanément, passez à Plus ou Pro.",
    plans: [
      {
        name: "Gratuit",
        price: "0 €",
        description: "Quand vous cherchez quelque chose de précis, sans être pressé.",
        features: [
          "2 recherches actives",
          "Chaque recherche couvre les 4 applis : Wallapop, Vinted, Milanuncios et Todocolección",
          "Filtres de prix, de zone et de mots à exclure",
          "Alertes 10 min après la publication de l'annonce",
        ],
        ctaLabel: "Commencer gratuitement",
        ctaHref: "#download-app",
      },
      {
        name: "Plus",
        price: "3,99 €",
        period: "/ mois",
        annualPrice: "ou 29,99 € par an",
        description: "Pour chercher plusieurs choses à la fois et être le premier averti.",
        features: [
          "5 recherches actives",
          "Alertes instantanées, dès la publication de l'annonce",
          "Recherches plus précises (jusqu'à 15 mots-clés)",
          "Tout le plan Gratuit",
        ],
        ctaLabel: "Choisir Plus",
        ctaHref: "#download-app",
      },
      {
        name: "Pro",
        price: "11,99 €",
        period: "/ mois",
        annualPrice: "ou 99,99 € par an",
        description: "Pour qui achète et revend souvent, les collectionneurs et les recherches avancées.",
        features: [
          "Recherches illimitées",
          "Alertes instantanées",
          "Mots-clés illimités",
          "IA incluse : 25 000 tokens par mois",
          "Filtres avancés avec regex",
          "Essai gratuit de 7 jours",
        ],
        ctaLabel: "Essayer Pro gratuitement",
        ctaHref: "#download-app",
        badge: "7 jours gratuits",
      },
    ],
  },
  community: {
    title: "Communauté",
    description: "Rejoignez-nous pour suivre les nouveautés, proposer des améliorations et partager des alertes avec d'autres utilisateurs de Vallax.",
    button: "Rejoindre sur Telegram",
  },
  guides: {
    title: "Guides de configuration",
    description: "Ressources rapides pour tirer le meilleur parti de Vallax.",
    eyebrow: "Guides",
    emptyMessage: "De nouveaux tutoriels arrivent bientot.",
    cardLabel: "Ressource",
    viewGuide: "Voir le guide",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      {
        question: "Vallax est-il gratuit ?",
        answer: "Oui. Vous pouvez le télécharger et avoir 2 recherches actives sur les 4 applis sans rien payer. Avec le plan Gratuit, l'alerte arrive 10 minutes après la publication de l'annonce ; pour être averti instantanément ou chercher plus de choses à la fois, passez à Plus ou Pro.",
      },
      {
        question: "Dois-je connecter mon compte Wallapop ou Vinted ?",
        answer: "Non. Vallax vous prévient seulement des nouvelles annonces. Quand l'une vous intéresse, vous l'ouvrez, discutez avec le vendeur et achetez sur Wallapop, Vinted, Milanuncios ou Todocolección comme d'habitude.",
      },
      {
        question: "Mon téléphone va-t-il être envahi de notifications ?",
        answer: "Non, c'est vous qui décidez. Avec le prix maximum, la zone et les mots que vous ne voulez pas voir, vous ne recevez que ce qui correspond. Et avant d'enregistrer une recherche, Vallax vous montre à peu près combien d'alertes par jour vous recevriez.",
      },
      {
        question: "Comment savoir si un prix est bon ?",
        answer: "Depuis n'importe quelle alerte, touchez « Combien ça coûte ? » et l'IA cherche des annonces similaires pour vous dire à combien ça se vend. Ça marche avec tous les plans grâce aux tokens IA : achetez-les en packs, échangez-les contre des points ou profitez de ceux inclus avec Pro.",
      },
      {
        question: "Quelle différence entre Plus et Pro ?",
        answer: "Plus, c'est pour le quotidien : 5 recherches à la fois et des alertes instantanées. Pro, c'est pour ceux qui cherchent beaucoup, comme les revendeurs ou les collectionneurs : recherches illimitées, filtres avancés et 25 000 tokens IA chaque mois. Les deux vous avertissent dès la publication de l'annonce ; le plan Gratuit, 10 minutes plus tard.",
      },
      {
        question: "Puis-je avoir Plus ou Pro gratuitement ?",
        answer: "Oui. Vous gagnez 1 point pour chaque ami qui utilise votre code et crée sa première recherche. Avec 3 points, vous obtenez 7 jours de Plus, et la boutique de points propose aussi des jours de Pro et des tokens IA.",
      },
      {
        question: "Que deviennent mes recherches si je change pour un plan inférieur ?",
        answer: "Elles ne sont jamais supprimées. Celles qui ne rentrent pas dans votre nouveau plan sont mises en pause et se réactivent toutes seules si vous repassez à un plan supérieur. Vous pouvez aussi les modifier pour qu'elles rentrent.",
      },
      {
        question: "La localisation fonctionne-t-elle sur toutes les plateformes ?",
        answer: "Wallapop, Milanuncios et Todocolección respectent la localisation. Vinted ne fournit pas de localisation précise : vous recevrez donc des annonces hors de votre zone même si vous la configurez.",
      },
    ],
  },
  footer: {
    tagline:
      "Votre outil de poche pour acheter d'occasion. On vous prévient dès que ce que vous cherchez apparaît.",
    productTitle: "Produit",
    legalTitle: "Mentions légales",
    legal: [
      { label: "Conditions d'utilisation", href: "/docs/terms-of-service" },
      { label: "Politique de confidentialité", href: "/docs/privacy-policy" },
      { label: "Politique de cookies", href: "/docs/cookie-policy" },
      { label: "Mentions légales", href: "/docs/legal-notice" },
      { label: "Crédits photos", href: "/es/creditos/" },
    ],
    contactEmailLabel: "vallaxdev@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/vallaxbot/" },
      { label: "YouTube", href: "https://www.youtube.com/@vallax-app/" },
    ],
    rights: "© 2026 Vallax. Tous droits réservés.",
  },
};

translations.it = {
  ...translations.en,
  locale: "it",
  seo: {
    title:
      "Vallax — Alert Wallapop, Vinted e Milanuncios",
    description:
      "L'app iOS e Android ti avvisa appena appare un nuovo annuncio su Wallapop, Vinted, Milanuncios o Todocolección. Scaricala gratuitamente.",
  },
  navbar: {
    ...translations.en.navbar,
    links: {
      home: "Home",
      features: "Vantaggi",
      faq: "FAQ",
      pricing: "Prezzi",
      community: "Comunità",
      guides: "Guide",
    },
    languageSwitcher: {
      label: "Lingua",
      shortLabel: "IT",
      target: "it",
      href: "/it/",
    },
    primaryCta: "Vai a Vallax",
  },
  home: {
    titleLead: "Ti avvisiamo appena qualcuno vende",
    titleAccent: "quello che cerchi",
    description: "Bici, passeggini, divani, console… Dicci cosa vuoi e quanto vuoi spendere: ti arriva un avviso sul telefono appena viene messo in vendita.",
    freeNote: "Gratis, senza carta",
    now: "ora",
    platformsTitle: "Cerca per te su",
    problem: {
      title: "Quattro app, una sola ricerca",
      description: "Non serve più ripetere la stessa ricerca in ogni app, una alla volta, più volte al giorno. Vallax le controlla tutte e quattro insieme e ti avvisa solo quando esce qualcosa che fa per te.",
    },
    slides: [
      {
        search: "Bici da passeggio",
        title: "Bici da passeggio con cestino",
      },
      {
        search: "Passeggino",
        title: "Passeggino con navicella e seduta",
      },
      {
        search: "Nintendo Switch",
        title: "Nintendo Switch con controller",
      },
      {
        search: "Divano 3 posti",
        title: "Divano grigio a 3 posti",
      },
    ],
    examples: {
      title: "Funziona per qualsiasi cosa di seconda mano",
      description: "Avvisi come questi arrivano ogni giorno. Quello che cerchi potrebbe essere il prossimo.",
      items: [
        "Giacca di jeans gialla, taglia M",
        "Bici da bambino da 14 pollici",
        "Fotocamera Pentax K1000 con obiettivo",
        "Macchina da caffè a capsule",
        "Chitarra elettrica con custodia",
        "Giradischi vintage",
        "Monopattino per bambini con cestino",
        "Tavolo rotondo con 4 sedie",
      ],
    },
    stepsTitle: "Facilissimo",
    steps: [
      {
        title: "Dicci cosa cerchi",
        description: "Scrivi cosa vuoi e quanto vuoi spendere. Per esempio: «passeggino, fino a 100 €».",
      },
      {
        title: "Ti arriva un avviso",
        description: "Appena qualcuno lo mette in vendita, ricevi una notifica sul telefono. Senza dover controllare di continuo.",
      },
      {
        title: "Lo compri sulla sua app",
        description: "Tocchi l'avviso e l'annuncio si apre su Wallapop, Vinted, Milanuncios o Todocolección. Parli con chi vende e lo compri lì, come sempre.",
      },
    ],
    why: {
      title: "Gli affari volano",
      description: "Quando qualcosa costa poco, in un attimo è già prenotato. Con Vallax lo sai subito, senza passare la giornata a controllare le app.",
      bullets: [
        "Senza aprire Wallapop ogni cinque minuti",
        "Le quattro app insieme, in un solo avviso",
        "Decidi tu il prezzo massimo e la zona",
      ],
      imageAlt: "Una PlayStation 5 usata con il suo controller",
    },
    cta: {
      title: "Cosa stai cercando?",
      description: "Diccelo e lascia che Vallax cerchi per te. È gratis.",
      resellers: "Compri per rivendere o collezioni?",
      resellersLink: "Scopri il piano Pro",
    },
  },
  features: {
    title: "Perche usare Vallax",
    description:
      "Tutto cio che ti serve per restare avanti agli altri acquirenti.",
    features: [
      {
        title: "Multi-piattaforma",
        description:
          "Wallapop, Vinted, Milanuncios e Todocolección in un unico posto.",
      },
      {
        title: "Istantaneo",
        description:
          "Quando viene pubblicato un nuovo annuncio, l'avviso appare subito senza attese.",
      },
      {
        title: "Preciso",
        description:
          "Filtra per parole chiave, esclusioni, prezzo e posizione.",
      },
      {
        title: "Intelligenza artificiale",
        description:
          "Filtra ogni annuncio con un'istruzione in linguaggio naturale e scopri a quanto si vende un articolo partendo dalla sua foto.",
      },
    ],
  },
  pricing: {
    title: "Gratis per iniziare",
    description: "Con il piano Gratis l'avviso arriva 10 minuti dopo la pubblicazione. Se vuoi saperlo all'istante, passa a Plus o Pro.",
    plans: [
      {
        name: "Gratis",
        price: "0 €",
        description: "Per quando cerchi qualcosa di preciso e non hai fretta.",
        features: [
          "2 ricerche attive",
          "Ogni ricerca controlla le 4 app: Wallapop, Vinted, Milanuncios e Todocolección",
          "Filtri per prezzo, zona e parole da evitare",
          "Avvisi 10 min dopo la pubblicazione dell'annuncio",
        ],
        ctaLabel: "Inizia gratis",
        ctaHref: "#download-app",
      },
      {
        name: "Plus",
        price: "3,99 €",
        period: "/ mese",
        annualPrice: "o 29,99 € all'anno",
        description: "Per cercare più cose insieme ed essere il primo a saperlo.",
        features: [
          "5 ricerche attive",
          "Avvisi istantanei, appena l'annuncio viene pubblicato",
          "Ricerche più precise (fino a 15 parole chiave)",
          "Tutto quello del piano Gratis",
        ],
        ctaLabel: "Scegli Plus",
        ctaHref: "#download-app",
      },
      {
        name: "Pro",
        price: "11,99 €",
        period: "/ mese",
        annualPrice: "o 99,99 € all'anno",
        description: "Per chi compra e vende spesso, per i collezionisti e per le ricerche avanzate.",
        features: [
          "Ricerche illimitate",
          "Avvisi istantanei",
          "Parole chiave illimitate",
          "IA inclusa: 25.000 token al mese",
          "Filtri avanzati con regex",
          "Prova gratuita di 7 giorni",
        ],
        ctaLabel: "Prova Pro gratis",
        ctaHref: "#download-app",
        badge: "7 giorni gratis",
      },
    ],
  },
  community: {
    title: "Community",
    description: "Entra per restare aggiornato sulle novità, proporre miglioramenti e condividere avvisi con altri utenti di Vallax.",
    button: "Unisciti su Telegram",
  },
  guides: {
    title: "Guide di configurazione",
    description: "Risorse rapide per ottenere il massimo da Vallax.",
    eyebrow: "Guide",
    emptyMessage: "Nuovi tutorial in arrivo.",
    cardLabel: "Risorsa",
    viewGuide: "Apri guida",
  },
  faq: {
    title: "Domande frequenti",
    items: [
      {
        question: "Vallax è gratis?",
        answer: "Sì. Puoi scaricarla e avere 2 ricerche attive sulle 4 app senza pagare nulla. Con il piano Gratis l'avviso arriva 10 minuti dopo la pubblicazione dell'annuncio; se vuoi saperlo all'istante o cercare più cose insieme, puoi passare a Plus o Pro.",
      },
      {
        question: "Devo collegare il mio account Wallapop o Vinted?",
        answer: "No. Vallax ti avvisa solo dei nuovi annunci. Quando uno ti interessa, lo apri, parli con il venditore e lo compri su Wallapop, Vinted, Milanuncios o Todocolección come sempre.",
      },
      {
        question: "Mi riempirà il telefono di notifiche?",
        answer: "No, decidi tu. Con il prezzo massimo, la zona e le parole che non vuoi vedere, ti arriva solo ciò che fa per te. E prima di salvare una ricerca, Vallax ti mostra più o meno quanti avvisi al giorno riceveresti.",
      },
      {
        question: "Come faccio a sapere se un prezzo è buono?",
        answer: "Da qualsiasi avviso, tocca «Quanto costa?» e l'IA cerca annunci simili per dirti a quanto si sta vendendo. Funziona con qualsiasi piano grazie ai token IA: puoi comprarli a pacchetti, riscattarli con i punti o averli inclusi con Pro.",
      },
      {
        question: "Che differenza c'è tra Plus e Pro?",
        answer: "Plus è per tutti i giorni: 5 ricerche insieme e avvisi istantanei. Pro è per chi cerca molto, come rivenditori o collezionisti: ricerche illimitate, filtri avanzati e 25.000 token IA ogni mese. Entrambi ti avvisano appena l'annuncio viene pubblicato; il piano Gratis, 10 minuti dopo.",
      },
      {
        question: "Posso avere Plus o Pro gratis?",
        answer: "Sì. Guadagni 1 punto per ogni amico che usa il tuo codice e crea la sua prima ricerca. Con 3 punti riscatti 7 giorni di Plus, e nel negozio punti ci sono anche giorni di Pro e token IA.",
      },
      {
        question: "Cosa succede alle mie ricerche se passo a un piano inferiore?",
        answer: "Non vengono mai cancellate. Quelle che non rientrano nel nuovo piano vengono messe in pausa e si riattivano da sole se torni a un piano superiore. Puoi anche modificarle perché rientrino.",
      },
      {
        question: "La posizione funziona su tutte le piattaforme?",
        answer: "Wallapop, Milanuncios e Todocolección rispettano la posizione. Vinted non offre una localizzazione precisa, quindi continuerai a ricevere annunci fuori dalla tua zona anche se la imposti.",
      },
    ],
  },
  footer: {
    tagline:
      "Il tuo strumento tascabile per comprare di seconda mano. Ti avvisiamo appena compare quello che cerchi.",
    productTitle: "Prodotto",
    legalTitle: "Legale",
    legal: [
      { label: "Termini di servizio", href: "/docs/terms-of-service" },
      { label: "Informativa sulla privacy", href: "/docs/privacy-policy" },
      { label: "Informativa sui cookie", href: "/docs/cookie-policy" },
      { label: "Note legali", href: "/docs/legal-notice" },
      { label: "Crediti fotografici", href: "/es/creditos/" },
    ],
    contactEmailLabel: "vallaxdev@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/vallaxbot/" },
      { label: "YouTube", href: "https://www.youtube.com/@vallax-app/" },
    ],
    rights: "© 2026 Vallax. Tutti i diritti riservati.",
  },
};

translations.pl = {
  ...translations.en,
  locale: "pl",
  seo: {
    title:
      "Vallax — Alerty Wallapop, Vinted i Milanuncios",
    description:
      "Aplikacja na iOS i Android powiadamia o nowych ofertach na Wallapop, Vinted, Milanuncios i Todocolección. Pobierz ją bezpłatnie.",
  },
  navbar: {
    ...translations.en.navbar,
    links: {
      home: "Start",
      features: "Korzyści",
      faq: "FAQ",
      pricing: "Cennik",
      community: "Społeczność",
      guides: "Poradniki",
    },
    languageSwitcher: {
      label: "Język",
      shortLabel: "PL",
      target: "pl",
      href: "/pl/",
    },
    primaryCta: "Przejdź do Vallax",
  },
  home: {
    titleLead: "Powiadomimy Cię, gdy tylko ktoś wystawi",
    titleAccent: "to, czego szukasz",
    description: "Rowery, wózki, kanapy, konsole… Powiedz nam, czego chcesz i ile chcesz wydać, a dostaniesz powiadomienie na telefon, gdy tylko pojawi się w sprzedaży.",
    freeNote: "Za darmo, bez karty",
    now: "teraz",
    platformsTitle: "Szuka za Ciebie w",
    problem: {
      title: "Cztery aplikacje, jedno wyszukiwanie",
      description: "Nie musisz już powtarzać tego samego wyszukiwania w każdej aplikacji po kolei, kilka razy dziennie. Vallax sprawdza wszystkie cztery naraz i powiadamia Cię tylko wtedy, gdy pojawi się coś, co pasuje.",
    },
    slides: [
      {
        search: "Rower miejski",
        title: "Rower miejski z koszykiem",
      },
      {
        search: "Wózek dziecięcy",
        title: "Wózek z gondolą i spacerówką",
      },
      {
        search: "Nintendo Switch",
        title: "Nintendo Switch z kontrolerami",
      },
      {
        search: "Kanapa 3-osobowa",
        title: "Szara kanapa 3-osobowa",
      },
    ],
    examples: {
      title: "Działa z każdą rzeczą z drugiej ręki",
      description: "Takie powiadomienia przychodzą codziennie. To, czego szukasz, może być następne.",
      items: [
        "Żółta kurtka jeansowa, rozmiar M",
        "Rower dziecięcy 14 cali",
        "Aparat Pentax K1000 z obiektywem",
        "Ekspres do kawy na kapsułki",
        "Gitara elektryczna z pokrowcem",
        "Gramofon vintage",
        "Hulajnoga dziecięca z koszykiem",
        "Okrągły stół z 4 krzesłami",
      ],
    },
    stepsTitle: "To proste",
    steps: [
      {
        title: "Powiedz, czego szukasz",
        description: "Wpisz, czego chcesz i ile chcesz wydać. Na przykład: „wózek dziecięcy, do 100 €”.",
      },
      {
        title: "Dostajesz powiadomienie",
        description: "Gdy tylko ktoś wystawi to na sprzedaż, dostajesz powiadomienie na telefon. Bez ciągłego sprawdzania.",
      },
      {
        title: "Kupujesz w jego aplikacji",
        description: "Dotknij powiadomienia, a ogłoszenie otworzy się w Wallapop, Vinted, Milanuncios lub Todocolección. Rozmawiasz ze sprzedawcą i kupujesz tam, jak zawsze.",
      },
    ],
    why: {
      title: "Okazje znikają szybko",
      description: "Gdy coś jest tanie, po chwili jest już zarezerwowane. Z Vallax dowiadujesz się od razu, bez całodniowego przeglądania aplikacji.",
      bullets: [
        "Bez otwierania Wallapop co pięć minut",
        "Cztery aplikacje naraz, w jednym powiadomieniu",
        "Ty ustalasz maksymalną cenę i okolicę",
      ],
      imageAlt: "Używane PlayStation 5 z kontrolerem",
    },
    cta: {
      title: "Czego szukasz?",
      description: "Powiedz nam i pozwól, by Vallax szukał za Ciebie. To nic nie kosztuje.",
      resellers: "Kupujesz, żeby odsprzedać, albo kolekcjonujesz?",
      resellersLink: "Zobacz plan Pro",
    },
  },
  features: {
    title: "Dlaczego Vallax",
    description:
      "Wszystko, czego potrzebujesz, aby byc szybszym od innych kupujacych.",
    features: [
      {
        title: "Wiele platform",
        description:
          "Wallapop, Vinted, Milanuncios i Todocolección w jednym miejscu.",
      },
      {
        title: "Natychmiast",
        description:
          "Gdy pojawia sie nowe ogloszenie, alert wyswietla sie od razu bez opoznien.",
      },
      {
        title: "Precyzyjnie",
        description:
          "Filtruj po slowach kluczowych, wykluczeniach, cenie i lokalizacji.",
      },
      {
        title: "Sztuczna inteligencja",
        description:
          "Filtruj każde ogłoszenie poleceniem w zwykłym języku i sprawdź, za ile sprzedaje się przedmiot na podstawie jego zdjęcia.",
      },
    ],
  },
  pricing: {
    title: "Na start za darmo",
    description: "W planie Darmowym powiadomienie przychodzi 10 minut po publikacji. Jeśli chcesz wiedzieć od razu, przejdź na Plus lub Pro.",
    plans: [
      {
        name: "Darmowy",
        price: "0 €",
        description: "Gdy szukasz czegoś konkretnego i się nie spieszysz.",
        features: [
          "2 aktywne wyszukiwania",
          "Każde wyszukiwanie sprawdza 4 aplikacje: Wallapop, Vinted, Milanuncios i Todocolección",
          "Filtry ceny, okolicy i wykluczonych słów",
          "Powiadomienia 10 min po publikacji ogłoszenia",
        ],
        ctaLabel: "Zacznij za darmo",
        ctaHref: "#download-app",
      },
      {
        name: "Plus",
        price: "3,99 €",
        period: "/ mies.",
        annualPrice: "lub 29,99 € rocznie",
        description: "Do szukania kilku rzeczy naraz i bycia pierwszym.",
        features: [
          "5 aktywnych wyszukiwań",
          "Natychmiastowe powiadomienia, gdy tylko ogłoszenie się pojawi",
          "Dokładniejsze wyszukiwania (do 15 słów kluczowych)",
          "Wszystko z planu Darmowego",
        ],
        ctaLabel: "Wybierz Plus",
        ctaHref: "#download-app",
      },
      {
        name: "Pro",
        price: "11,99 €",
        period: "/ mies.",
        annualPrice: "lub 99,99 € rocznie",
        description: "Dla tych, którzy często kupują i sprzedają, kolekcjonerów i zaawansowanych wyszukiwań.",
        features: [
          "Nielimitowane wyszukiwania",
          "Natychmiastowe powiadomienia",
          "Nielimitowane słowa kluczowe",
          "AI w cenie: 25 000 tokenów miesięcznie",
          "Zaawansowane filtry z regex",
          "7 dni za darmo",
        ],
        ctaLabel: "Wypróbuj Pro za darmo",
        ctaHref: "#download-app",
        badge: "7 dni za darmo",
      },
    ],
  },
  community: {
    title: "Społeczność",
    description: "Dołącz, aby śledzić nowości, proponować ulepszenia i dzielić się alertami z innymi użytkownikami Vallax.",
    button: "Dołącz na Telegramie",
  },
  guides: {
    title: "Poradniki konfiguracji",
    description: "Szybkie zasoby, aby wycisnac maksimum z Vallax.",
    eyebrow: "Poradniki",
    emptyMessage: "Nowe poradniki wkrotce.",
    cardLabel: "Material",
    viewGuide: "Otworz poradnik",
  },
  faq: {
    title: "Najczęstsze pytania",
    items: [
      {
        question: "Czy Vallax jest darmowy?",
        answer: "Tak. Możesz go pobrać i mieć 2 aktywne wyszukiwania we wszystkich 4 aplikacjach bez płacenia. W planie Darmowym powiadomienie przychodzi 10 minut po publikacji ogłoszenia; jeśli chcesz wiedzieć od razu albo szukać więcej rzeczy naraz, możesz przejść na Plus lub Pro.",
      },
      {
        question: "Czy muszę łączyć konto Wallapop lub Vinted?",
        answer: "Nie. Vallax tylko powiadamia Cię o nowych ogłoszeniach. Gdy któreś Cię zainteresuje, otwierasz je, rozmawiasz ze sprzedawcą i kupujesz w Wallapop, Vinted, Milanuncios lub Todocolección jak zawsze.",
      },
      {
        question: "Czy telefon zaleją powiadomienia?",
        answer: "Nie, to Ty decydujesz. Dzięki maksymalnej cenie, okolicy i słowom, których nie chcesz widzieć, dostajesz tylko to, co pasuje. A zanim zapiszesz wyszukiwanie, Vallax pokaże Ci, ile mniej więcej powiadomień dziennie byś dostawał.",
      },
      {
        question: "Skąd mam wiedzieć, czy cena jest dobra?",
        answer: "W dowolnym powiadomieniu dotknij „Ile to kosztuje?”, a AI poszuka podobnych ogłoszeń i powie Ci, za ile to się sprzedaje. Działa w każdym planie z tokenami AI: możesz je kupić w pakietach, wymienić za punkty albo mieć w cenie z Pro.",
      },
      {
        question: "Czym różni się Plus od Pro?",
        answer: "Plus jest na co dzień: 5 wyszukiwań naraz i natychmiastowe powiadomienia. Pro jest dla tych, którzy szukają dużo, jak odsprzedający czy kolekcjonerzy: nielimitowane wyszukiwania, zaawansowane filtry i 25 000 tokenów AI co miesiąc. Oba powiadamiają Cię, gdy tylko ogłoszenie się pojawi; plan Darmowy po 10 minutach.",
      },
      {
        question: "Czy mogę dostać Plus lub Pro za darmo?",
        answer: "Tak. Dostajesz 1 punkt za każdego znajomego, który użyje Twojego kodu i utworzy pierwsze wyszukiwanie. Za 3 punkty wymienisz 7 dni Plus, a w sklepie z punktami są też dni Pro i tokeny AI.",
      },
      {
        question: "Co się stanie z moimi wyszukiwaniami, jeśli zmienię plan na niższy?",
        answer: "Nigdy nie są usuwane. Te, które nie mieszczą się w nowym planie, zostaną wstrzymane i same wrócą, jeśli znów przejdziesz na wyższy plan. Możesz też je edytować, żeby pasowały.",
      },
      {
        question: "Czy lokalizacja działa na wszystkich platformach?",
        answer: "Wallapop, Milanuncios i Todocolección uwzględniają lokalizację. Vinted nie podaje dokładnej lokalizacji, więc nadal będziesz dostawać ogłoszenia spoza swojej okolicy, nawet jeśli ją ustawisz.",
      },
    ],
  },
  footer: {
    tagline:
      "Twoje kieszonkowe narzędzie do zakupów z drugiej ręki. Powiadomimy Cię, gdy tylko pojawi się to, czego szukasz.",
    productTitle: "Produkt",
    legalTitle: "Informacje prawne",
    legal: [
      { label: "Regulamin", href: "/docs/terms-of-service" },
      { label: "Polityka prywatności", href: "/docs/privacy-policy" },
      { label: "Polityka cookies", href: "/docs/cookie-policy" },
      { label: "Nota prawna", href: "/docs/legal-notice" },
      { label: "Źródła zdjęć", href: "/es/creditos/" },
    ],
    contactEmailLabel: "vallaxdev@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/vallaxbot/" },
      { label: "YouTube", href: "https://www.youtube.com/@vallax-app/" },
    ],
    rights: "© 2026 Vallax. Wszelkie prawa zastrzeżone.",
  },
};

export function isLocale(value: string | undefined): value is Locale {
  if (!value) return false;
  return (locales as string[]).includes(value);
}
