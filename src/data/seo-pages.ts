import type { Locale } from "../i18n";

export interface SeoDetail {
    slug: string;
    locale: Record<
        Locale,
        {
            title: string;
            description: string;
            intro: string;
            bullets: string[];
            cta: string;
        }
    >;
}

export const seoUi: Record<
    Locale,
    {
        platformHubTitle: string;
        platformHubDescription: string;
        solutionHubTitle: string;
        solutionHubDescription: string;
        relatedTitle: string;
        platformGroupTitle: string;
        solutionGroupTitle: string;
    }
> = {
    es: {
        platformHubTitle: "Alertas por plataforma",
        platformHubDescription: "Cómo te ayuda Vallax en cada app de segunda mano.",
        solutionHubTitle: "Vallax según lo que buscas",
        solutionHubDescription: "Para quien revende, para quien colecciona y para quien busca chollos.",
        relatedTitle: "También te puede interesar",
        platformGroupTitle: "Plataformas",
        solutionGroupTitle: "Para quién es",
    },
    en: {
        platformHubTitle: "Alerts by app",
        platformHubDescription: "How Vallax helps on each second-hand app.",
        solutionHubTitle: "Vallax for what you're after",
        solutionHubDescription: "For resellers, collectors and bargain hunters.",
        relatedTitle: "You may also like",
        platformGroupTitle: "Apps",
        solutionGroupTitle: "Who it's for",
    },
    fr: {
        platformHubTitle: "Alertes par appli",
        platformHubDescription: "Comment Vallax vous aide sur chaque appli d'occasion.",
        solutionHubTitle: "Vallax selon ce que vous cherchez",
        solutionHubDescription: "Pour les revendeurs, les collectionneurs et les chasseurs de bonnes affaires.",
        relatedTitle: "À voir aussi",
        platformGroupTitle: "Applis",
        solutionGroupTitle: "Pour qui",
    },
    it: {
        platformHubTitle: "Avvisi per app",
        platformHubDescription: "Come ti aiuta Vallax su ogni app di seconda mano.",
        solutionHubTitle: "Vallax in base a ciò che cerchi",
        solutionHubDescription: "Per chi rivende, chi colleziona e chi cerca affari.",
        relatedTitle: "Potrebbe interessarti anche",
        platformGroupTitle: "App",
        solutionGroupTitle: "Per chi è",
    },
    pl: {
        platformHubTitle: "Alerty według aplikacji",
        platformHubDescription: "Jak Vallax pomaga w każdej aplikacji z drugiej ręki.",
        solutionHubTitle: "Vallax według tego, czego szukasz",
        solutionHubDescription: "Dla odsprzedających, kolekcjonerów i łowców okazji.",
        relatedTitle: "Może Cię też zainteresować",
        platformGroupTitle: "Aplikacje",
        solutionGroupTitle: "Dla kogo",
    },
};

export const platformPages: SeoDetail[] = [
    {
        slug: "wallapop-alerts",
        locale: {
            es: {
                title: "Alertas de Wallapop para enterarte antes que nadie",
                description:
                    "Dile a Vallax qué buscas en Wallapop y te avisamos al móvil en cuanto alguien lo pone a la venta. Sin entrar en la app cada cinco minutos.",
                intro:
                    "En Wallapop lo que está bien de precio vuela. Con Vallax te llega un aviso en cuanto sale, para que escribas al vendedor antes que los demás.",
                bullets: [
                    "Te avisamos en cuanto se publica el anuncio.",
                    "Tú pones el precio máximo, la zona y las palabras que no quieres ver.",
                    "Sirve para todo: bicis, carritos, muebles, consolas, móviles…",
                ],
                cta: "Crea tu alerta de Wallapop",
            },
            en: {
                title: "Wallapop alerts so you hear about it first",
                description:
                    "Tell Vallax what you're looking for on Wallapop and we'll alert your phone the moment someone lists it. No need to open the app every five minutes.",
                intro:
                    "On Wallapop, anything well priced goes fast. With Vallax you get an alert as soon as it's listed, so you can message the seller before anyone else.",
                bullets: [
                    "We alert you the moment the listing goes up.",
                    "You set the maximum price, the area and the words you don't want to see.",
                    "Works for anything: bikes, strollers, furniture, consoles, phones…",
                ],
                cta: "Create your Wallapop alert",
            },
            fr: {
                title: "Alertes Wallapop pour être le premier informé",
                description:
                    "Dites à Vallax ce que vous cherchez sur Wallapop et on vous prévient sur votre téléphone dès que quelqu'un le met en vente. Sans ouvrir l'appli toutes les cinq minutes.",
                intro:
                    "Sur Wallapop, ce qui est bien placé part vite. Avec Vallax, vous recevez une alerte dès la mise en ligne, pour écrire au vendeur avant les autres.",
                bullets: [
                    "On vous prévient dès que l'annonce est publiée.",
                    "Vous fixez le prix maximum, la zone et les mots que vous ne voulez pas voir.",
                    "Ça marche pour tout : vélos, poussettes, meubles, consoles, téléphones…",
                ],
                cta: "Créez votre alerte Wallapop",
            },
            it: {
                title: "Avvisi di Wallapop per saperlo prima di tutti",
                description:
                    "Di' a Vallax cosa cerchi su Wallapop e ti avvisiamo sul telefono appena qualcuno lo mette in vendita. Senza aprire l'app ogni cinque minuti.",
                intro:
                    "Su Wallapop ciò che ha un buon prezzo vola. Con Vallax ricevi un avviso appena esce, così scrivi al venditore prima degli altri.",
                bullets: [
                    "Ti avvisiamo appena l'annuncio viene pubblicato.",
                    "Scegli tu il prezzo massimo, la zona e le parole che non vuoi vedere.",
                    "Va bene per tutto: bici, passeggini, mobili, console, telefoni…",
                ],
                cta: "Crea il tuo avviso di Wallapop",
            },
            pl: {
                title: "Alerty Wallapop, żeby dowiedzieć się pierwszy",
                description:
                    "Powiedz Vallax, czego szukasz na Wallapop, a powiadomimy Cię na telefon, gdy tylko ktoś to wystawi. Bez otwierania aplikacji co pięć minut.",
                intro:
                    "Na Wallapop dobre ceny znikają szybko. Z Vallax dostajesz powiadomienie od razu po publikacji, więc piszesz do sprzedawcy przed innymi.",
                bullets: [
                    "Powiadomimy Cię, gdy tylko ogłoszenie się pojawi.",
                    "Ty ustalasz maksymalną cenę, okolicę i słowa, których nie chcesz widzieć.",
                    "Sprawdza się przy wszystkim: rowery, wózki, meble, konsole, telefony…",
                ],
                cta: "Utwórz alert Wallapop",
            },
        },
    },
    {
        slug: "vinted-alerts",
        locale: {
            es: {
                title: "Alertas de Vinted para encontrar la prenda que buscas",
                description:
                    "Recibe un aviso al móvil en cuanto aparece en Vinted la ropa, las zapatillas o el bolso que buscas, al precio que quieres pagar.",
                intro:
                    "En Vinted lo bueno a buen precio dura poco. Vallax mira por ti y te avisa en cuanto alguien sube lo que buscas.",
                bullets: [
                    "Te avisamos en cuanto se sube la prenda.",
                    "Busca por marca, modelo y precio máximo.",
                    "Descarta lo que no quieres con palabras a evitar.",
                ],
                cta: "Crea tu alerta de Vinted",
            },
            en: {
                title: "Vinted alerts to find the piece you want",
                description:
                    "Get an alert on your phone as soon as the clothes, trainers or bag you're after appear on Vinted, at the price you want to pay.",
                intro:
                    "On Vinted, good items at good prices don't last. Vallax keeps watch and alerts you as soon as someone uploads what you're looking for.",
                bullets: [
                    "We alert you as soon as the item is uploaded.",
                    "Search by brand, model and maximum price.",
                    "Rule out what you don't want with excluded words.",
                ],
                cta: "Create your Vinted alert",
            },
            fr: {
                title: "Alertes Vinted pour trouver la pièce que vous cherchez",
                description:
                    "Recevez une alerte sur votre téléphone dès que les vêtements, les baskets ou le sac que vous cherchez apparaissent sur Vinted, au prix que vous voulez payer.",
                intro:
                    "Sur Vinted, les bonnes pièces à bon prix ne durent pas. Vallax surveille pour vous et vous prévient dès que quelqu'un publie ce que vous cherchez.",
                bullets: [
                    "On vous prévient dès que l'article est publié.",
                    "Cherchez par marque, modèle et prix maximum.",
                    "Écartez ce que vous ne voulez pas avec des mots à exclure.",
                ],
                cta: "Créez votre alerte Vinted",
            },
            it: {
                title: "Avvisi di Vinted per trovare il capo che cerchi",
                description:
                    "Ricevi un avviso sul telefono appena compaiono su Vinted i vestiti, le scarpe o la borsa che cerchi, al prezzo che vuoi pagare.",
                intro:
                    "Su Vinted le cose belle a buon prezzo durano poco. Vallax controlla per te e ti avvisa appena qualcuno carica quello che cerchi.",
                bullets: [
                    "Ti avvisiamo appena il capo viene caricato.",
                    "Cerca per marca, modello e prezzo massimo.",
                    "Scarta ciò che non vuoi con le parole da escludere.",
                ],
                cta: "Crea il tuo avviso di Vinted",
            },
            pl: {
                title: "Alerty Vinted, żeby znaleźć rzecz, której szukasz",
                description:
                    "Dostań powiadomienie na telefon, gdy tylko na Vinted pojawią się ubrania, buty albo torebka, których szukasz, w cenie, jaką chcesz zapłacić.",
                intro:
                    "Na Vinted dobre rzeczy w dobrej cenie szybko znikają. Vallax pilnuje za Ciebie i powiadamia, gdy tylko ktoś doda to, czego szukasz.",
                bullets: [
                    "Powiadomimy Cię, gdy tylko rzecz zostanie dodana.",
                    "Szukaj po marce, modelu i maksymalnej cenie.",
                    "Odrzucaj to, czego nie chcesz, za pomocą wykluczonych słów.",
                ],
                cta: "Utwórz alert Vinted",
            },
        },
    },
    {
        slug: "milanuncios-alerts",
        locale: {
            es: {
                title: "Alertas de Milanuncios para no perderte nada",
                description:
                    "Vallax revisa Milanuncios por ti y te avisa al móvil cuando aparece lo que buscas: muebles, herramientas, electrodomésticos, motor…",
                intro:
                    "En Milanuncios se publica de todo y cuesta estar pendiente. Dinos qué buscas y deja que Vallax mire por ti.",
                bullets: [
                    "Te avisamos en cuanto se publica algo que encaja.",
                    "Filtra por precio y zona para ver solo lo que te interesa.",
                    "Perfecto para cosas de casa, herramientas y motor.",
                ],
                cta: "Crea tu alerta de Milanuncios",
            },
            en: {
                title: "Milanuncios alerts so you don't miss a thing",
                description:
                    "Vallax checks Milanuncios for you and alerts your phone when what you want appears: furniture, tools, appliances, vehicles…",
                intro:
                    "Milanuncios has listings for everything, and keeping up is hard. Tell us what you're looking for and let Vallax keep watch for you.",
                bullets: [
                    "We alert you as soon as something that fits is listed.",
                    "Filter by price and area to see only what interests you.",
                    "Perfect for home items, tools and vehicles.",
                ],
                cta: "Create your Milanuncios alert",
            },
            fr: {
                title: "Alertes Milanuncios pour ne rien rater",
                description:
                    "Vallax parcourt Milanuncios pour vous et vous prévient quand ce que vous cherchez apparaît : meubles, outils, électroménager, véhicules…",
                intro:
                    "Sur Milanuncios, on trouve de tout et il est difficile de suivre. Dites-nous ce que vous cherchez et laissez Vallax surveiller pour vous.",
                bullets: [
                    "On vous prévient dès qu'une annonce correspond.",
                    "Filtrez par prix et par zone pour ne voir que ce qui vous intéresse.",
                    "Idéal pour la maison, les outils et les véhicules.",
                ],
                cta: "Créez votre alerte Milanuncios",
            },
            it: {
                title: "Avvisi di Milanuncios per non perderti niente",
                description:
                    "Vallax controlla Milanuncios per te e ti avvisa sul telefono quando compare quello che cerchi: mobili, attrezzi, elettrodomestici, motori…",
                intro:
                    "Su Milanuncios si pubblica di tutto ed è difficile stare dietro a ogni annuncio. Dicci cosa cerchi e lascia che Vallax controlli per te.",
                bullets: [
                    "Ti avvisiamo appena viene pubblicato qualcosa che fa per te.",
                    "Filtra per prezzo e zona per vedere solo ciò che ti interessa.",
                    "Perfetto per casa, attrezzi e motori.",
                ],
                cta: "Crea il tuo avviso di Milanuncios",
            },
            pl: {
                title: "Alerty Milanuncios, żeby nic Ci nie umknęło",
                description:
                    "Vallax przegląda Milanuncios za Ciebie i powiadamia na telefon, gdy pojawi się to, czego szukasz: meble, narzędzia, AGD, pojazdy…",
                intro:
                    "Na Milanuncios jest wszystko i trudno za tym nadążyć. Powiedz nam, czego szukasz, a Vallax będzie pilnował za Ciebie.",
                bullets: [
                    "Powiadomimy Cię, gdy tylko pojawi się coś pasującego.",
                    "Filtruj po cenie i okolicy, żeby widzieć tylko to, co Cię interesuje.",
                    "Idealne do rzeczy do domu, narzędzi i pojazdów.",
                ],
                cta: "Utwórz alert Milanuncios",
            },
        },
    },
    {
        slug: "todocoleccion-alerts",
        locale: {
            es: {
                title: "Alertas de Todocolección para coleccionistas",
                description:
                    "Recibe un aviso en cuanto aparece en Todocolección la pieza que te falta: cámaras, discos, juguetes antiguos, cartas, monedas…",
                intro:
                    "Las piezas difíciles salen pocas veces y se van rápido. Vallax vigila Todocolección por ti y te avisa al momento.",
                bullets: [
                    "Te avisamos en cuanto sale la pieza que buscas.",
                    "Afina con palabras clave para nichos muy concretos.",
                    "Combínalo con Wallapop y Vinted en la misma búsqueda.",
                ],
                cta: "Crea tu alerta de Todocolección",
            },
            en: {
                title: "Todocolección alerts for collectors",
                description:
                    "Get an alert as soon as the piece you're missing appears on Todocolección: cameras, records, vintage toys, cards, coins…",
                intro:
                    "Hard-to-find pieces rarely come up and go fast. Vallax watches Todocolección for you and alerts you right away.",
                bullets: [
                    "We alert you as soon as the piece you want appears.",
                    "Fine-tune with keywords for very specific niches.",
                    "Combine it with Wallapop and Vinted in the same search.",
                ],
                cta: "Create your Todocolección alert",
            },
            fr: {
                title: "Alertes Todocolección pour les collectionneurs",
                description:
                    "Recevez une alerte dès que la pièce qui vous manque apparaît sur Todocolección : appareils photo, vinyles, jouets anciens, cartes, monnaies…",
                intro:
                    "Les pièces rares sortent peu et partent vite. Vallax surveille Todocolección pour vous et vous prévient tout de suite.",
                bullets: [
                    "On vous prévient dès que la pièce que vous cherchez apparaît.",
                    "Affinez avec des mots-clés pour des niches très précises.",
                    "Combinez-le avec Wallapop et Vinted dans la même recherche.",
                ],
                cta: "Créez votre alerte Todocolección",
            },
            it: {
                title: "Avvisi di Todocolección per collezionisti",
                description:
                    "Ricevi un avviso appena compare su Todocolección il pezzo che ti manca: fotocamere, dischi, giocattoli d'epoca, carte, monete…",
                intro:
                    "I pezzi rari escono di rado e spariscono in fretta. Vallax controlla Todocolección per te e ti avvisa subito.",
                bullets: [
                    "Ti avvisiamo appena esce il pezzo che cerchi.",
                    "Affina con parole chiave per nicchie molto specifiche.",
                    "Combinalo con Wallapop e Vinted nella stessa ricerca.",
                ],
                cta: "Crea il tuo avviso di Todocolección",
            },
            pl: {
                title: "Alerty Todocolección dla kolekcjonerów",
                description:
                    "Dostań powiadomienie, gdy tylko na Todocolección pojawi się brakujący egzemplarz: aparaty, płyty, stare zabawki, karty, monety…",
                intro:
                    "Trudne do zdobycia egzemplarze pojawiają się rzadko i szybko znikają. Vallax pilnuje Todocolección za Ciebie i powiadamia od razu.",
                bullets: [
                    "Powiadomimy Cię, gdy tylko pojawi się egzemplarz, którego szukasz.",
                    "Doprecyzuj słowami kluczowymi dla bardzo wąskich nisz.",
                    "Połącz z Wallapop i Vinted w jednym wyszukiwaniu.",
                ],
                cta: "Utwórz alert Todocolección",
            },
        },
    },
];

export const solutionPages: SeoDetail[] = [
    {
        slug: "for-resellers",
        locale: {
            es: {
                title: "Vallax para revendedores que necesitan velocidad",
                description:
                    "Si compras para revender, llegar el primero lo es todo. Vallax te avisa al instante y te dice a cuánto se vende cada artículo.",
                intro:
                    "Si revendes, el margen se lo lleva quien escribe primero. Con Plus y Pro el aviso te llega en cuanto se publica el anuncio.",
                bullets: [
                    "Avisos al instante con Plus y Pro.",
                    "Búsquedas ilimitadas y filtros avanzados con Pro.",
                    "Pulsa «¿Cuánto cuesta?» y sabrás a cuánto se vende y qué margen te queda.",
                ],
                cta: "Ver planes Plus y Pro",
            },
            en: {
                title: "Vallax for resellers who need speed",
                description:
                    "If you buy to resell, getting there first is everything. Vallax alerts you instantly and tells you what each item sells for.",
                intro:
                    "If you resell, the margin goes to whoever messages first. With Plus and Pro the alert arrives the moment the listing is posted.",
                bullets: [
                    "Instant alerts with Plus and Pro.",
                    "Unlimited searches and advanced filters with Pro.",
                    "Tap \"How much is it?\" to see what it sells for and the margin you'd make.",
                ],
                cta: "See the Plus and Pro plans",
            },
            fr: {
                title: "Vallax pour les revendeurs qui ont besoin de vitesse",
                description:
                    "Si vous achetez pour revendre, arriver le premier fait toute la différence. Vallax vous prévient instantanément et vous dit à combien se vend chaque article.",
                intro:
                    "Quand on revend, la marge revient à celui qui écrit en premier. Avec Plus et Pro, l'alerte arrive dès la publication de l'annonce.",
                bullets: [
                    "Alertes instantanées avec Plus et Pro.",
                    "Recherches illimitées et filtres avancés avec Pro.",
                    "Touchez « Combien ça coûte ? » pour savoir à combien ça se vend et quelle marge il vous reste.",
                ],
                cta: "Voir les plans Plus et Pro",
            },
            it: {
                title: "Vallax per rivenditori che hanno bisogno di velocità",
                description:
                    "Se compri per rivendere, arrivare per primo è tutto. Vallax ti avvisa all'istante e ti dice a quanto si vende ogni articolo.",
                intro:
                    "Se rivendi, il margine va a chi scrive per primo. Con Plus e Pro l'avviso arriva appena l'annuncio viene pubblicato.",
                bullets: [
                    "Avvisi istantanei con Plus e Pro.",
                    "Ricerche illimitate e filtri avanzati con Pro.",
                    "Tocca «Quanto costa?» per sapere a quanto si vende e che margine ti resta.",
                ],
                cta: "Vedi i piani Plus e Pro",
            },
            pl: {
                title: "Vallax dla odsprzedających, którzy potrzebują szybkości",
                description:
                    "Jeśli kupujesz, żeby odsprzedać, liczy się bycie pierwszym. Vallax powiadamia natychmiast i mówi, za ile sprzedaje się każdy przedmiot.",
                intro:
                    "Przy odsprzedaży marżę zgarnia ten, kto napisze pierwszy. W Plus i Pro powiadomienie przychodzi, gdy tylko ogłoszenie zostanie opublikowane.",
                bullets: [
                    "Natychmiastowe powiadomienia w Plus i Pro.",
                    "Nielimitowane wyszukiwania i zaawansowane filtry w Pro.",
                    "Dotknij „Ile to kosztuje?”, żeby sprawdzić, za ile to się sprzedaje i jaka zostanie Ci marża.",
                ],
                cta: "Zobacz plany Plus i Pro",
            },
        },
    },
    {
        slug: "for-collectors",
        locale: {
            es: {
                title: "Vallax para coleccionistas que no quieren llegar tarde",
                description:
                    "Recibe un aviso en cuanto aparece la pieza que te falta en Wallapop, Vinted, Milanuncios o Todocolección.",
                intro:
                    "Cuando buscas algo difícil de encontrar, perderte una buena ocasión duele. Vallax vigila las cuatro apps por ti.",
                bullets: [
                    "Ideal para consolas retro, cartas, discos, cámaras y juguetes antiguos.",
                    "Te avisamos antes de que la pieza desaparezca.",
                    "Palabras clave y exclusiones para nichos muy concretos.",
                ],
                cta: "Crea tu primera alerta",
            },
            en: {
                title: "Vallax for collectors who don't want to be late",
                description:
                    "Get an alert as soon as the piece you're missing appears on Wallapop, Vinted, Milanuncios or Todocolección.",
                intro:
                    "When you're hunting for something hard to find, missing a good chance hurts. Vallax watches all four apps for you.",
                bullets: [
                    "Great for retro consoles, cards, records, cameras and vintage toys.",
                    "We alert you before the piece disappears.",
                    "Keywords and exclusions for very specific niches.",
                ],
                cta: "Create your first alert",
            },
            fr: {
                title: "Vallax pour les collectionneurs qui ne veulent pas arriver trop tard",
                description:
                    "Recevez une alerte dès que la pièce qui vous manque apparaît sur Wallapop, Vinted, Milanuncios ou Todocolección.",
                intro:
                    "Quand on cherche quelque chose de rare, rater une bonne occasion fait mal. Vallax surveille les quatre applis pour vous.",
                bullets: [
                    "Idéal pour les consoles rétro, les cartes, les vinyles, les appareils photo et les jouets anciens.",
                    "On vous prévient avant que la pièce ne disparaisse.",
                    "Mots-clés et exclusions pour des niches très précises.",
                ],
                cta: "Créez votre première alerte",
            },
            it: {
                title: "Vallax per collezionisti che non vogliono arrivare tardi",
                description:
                    "Ricevi un avviso appena compare il pezzo che ti manca su Wallapop, Vinted, Milanuncios o Todocolección.",
                intro:
                    "Quando cerchi qualcosa di difficile da trovare, perdere una buona occasione fa male. Vallax controlla le quattro app per te.",
                bullets: [
                    "Ideale per console retrò, carte, dischi, fotocamere e giocattoli d'epoca.",
                    "Ti avvisiamo prima che il pezzo sparisca.",
                    "Parole chiave ed esclusioni per nicchie molto specifiche.",
                ],
                cta: "Crea il tuo primo avviso",
            },
            pl: {
                title: "Vallax dla kolekcjonerów, którzy nie chcą się spóźnić",
                description:
                    "Dostań powiadomienie, gdy tylko brakujący egzemplarz pojawi się na Wallapop, Vinted, Milanuncios lub Todocolección.",
                intro:
                    "Kiedy szukasz czegoś trudnego do zdobycia, przegapiona okazja boli. Vallax pilnuje wszystkich czterech aplikacji za Ciebie.",
                bullets: [
                    "Idealne do retro konsol, kart, płyt, aparatów i starych zabawek.",
                    "Powiadomimy Cię, zanim egzemplarz zniknie.",
                    "Słowa kluczowe i wykluczenia dla bardzo wąskich nisz.",
                ],
                cta: "Utwórz pierwszy alert",
            },
        },
    },
    {
        slug: "for-bargain-hunters",
        locale: {
            es: {
                title: "Vallax para cazadores de chollos en segunda mano",
                description:
                    "Descubre cómo Vallax te avisa de los chollos de segunda mano antes que a los demás, sin estar refrescando las apps.",
                intro:
                    "Si te gusta encontrar buenos precios, Vallax mira Wallapop, Vinted, Milanuncios y Todocolección por ti y te avisa cuando sale algo que merece la pena.",
                bullets: [
                    "Las cuatro apps en una sola búsqueda.",
                    "Tú decides el precio máximo y la zona.",
                    "Perfecto para comprar barato para ti o para tu casa.",
                ],
                cta: "Empieza gratis",
            },
            en: {
                title: "Vallax for second-hand bargain hunters",
                description:
                    "See how Vallax alerts you to second-hand bargains before everyone else, without refreshing the apps.",
                intro:
                    "If you love finding good prices, Vallax checks Wallapop, Vinted, Milanuncios and Todocolección for you and alerts you when something worth it shows up.",
                bullets: [
                    "All four apps in a single search.",
                    "You set the maximum price and the area.",
                    "Perfect for buying cheap for yourself or your home.",
                ],
                cta: "Start free",
            },
            fr: {
                title: "Vallax pour les chasseurs de bonnes affaires d'occasion",
                description:
                    "Découvrez comment Vallax vous signale les bonnes affaires d'occasion avant les autres, sans rafraîchir les applis.",
                intro:
                    "Si vous aimez dénicher les bons prix, Vallax parcourt Wallapop, Vinted, Milanuncios et Todocolección pour vous et vous prévient quand quelque chose en vaut la peine.",
                bullets: [
                    "Les quatre applis dans une seule recherche.",
                    "Vous choisissez le prix maximum et la zone.",
                    "Parfait pour acheter pas cher pour vous ou pour la maison.",
                ],
                cta: "Commencer gratuitement",
            },
            it: {
                title: "Vallax per cacciatori di affari di seconda mano",
                description:
                    "Scopri come Vallax ti segnala gli affari di seconda mano prima degli altri, senza aggiornare le app di continuo.",
                intro:
                    "Se ti piace trovare buoni prezzi, Vallax controlla Wallapop, Vinted, Milanuncios e Todocolección per te e ti avvisa quando esce qualcosa che merita.",
                bullets: [
                    "Le quattro app in una sola ricerca.",
                    "Decidi tu il prezzo massimo e la zona.",
                    "Perfetto per comprare a poco per te o per la casa.",
                ],
                cta: "Inizia gratis",
            },
            pl: {
                title: "Vallax dla łowców okazji z drugiej ręki",
                description:
                    "Zobacz, jak Vallax powiadamia Cię o okazjach z drugiej ręki przed innymi, bez ciągłego odświeżania aplikacji.",
                intro:
                    "Jeśli lubisz znajdować dobre ceny, Vallax sprawdza za Ciebie Wallapop, Vinted, Milanuncios i Todocolección i powiadamia, gdy pojawi się coś wartego uwagi.",
                bullets: [
                    "Cztery aplikacje w jednym wyszukiwaniu.",
                    "Ty ustalasz maksymalną cenę i okolicę.",
                    "Idealne do tanich zakupów dla siebie lub do domu.",
                ],
                cta: "Zacznij za darmo",
            },
        },
    },
];
