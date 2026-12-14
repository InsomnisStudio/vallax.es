// Second-hand price pages (/es/segunda-mano/<slug>/). Each one targets the
// "<product> segunda mano" searches and answers what a casual buyer wants to
// know first: how much it costs and what a good price is.
//
// Prices are asking prices of Wallapop listings: the 25th percentile, median
// and 75th percentile of each variant, after dropping searches ("busco"),
// broken units, accessories and obvious outliers. Re-sample them every month
// with `python3 scripts/sample-prices.py prices.json`, copy the figures here and
// bump `pricesSampledAt`; the pages print the date and the number of listings.

export interface PriceVariant {
    name: string;
    p25: number;
    median: number;
    p75: number;
    listings: number;
    note?: string;
}

export interface PriceGuide {
    slug: string;
    /** Short product name for links and the hub ("PS5"). */
    name: string;
    seoTitle: string;
    description: string;
    h1: string;
    intro: string;
    /** Index of the variant shown as the big headline price. */
    headline: number;
    headlineLabel: string;
    variants: PriceVariant[];
    checks: string[];
    warnings: string[];
    /** What the alert CTA proposes: search words for the headline variant. */
    alertSearch: string;
    faq: { question: string; answer: string }[];
}

export const pricesSampledAt = new Date("2026-12-14T12:00:00+01:00");

/** The 25th percentile rounded down: what we call a good price. */
export const goodPrice = (variant: PriceVariant) => {
    const step = variant.p25 >= 100 ? 10 : 5;
    return Math.floor(variant.p25 / step) * step;
};

export const priceGuides: PriceGuide[] = [
    {
        slug: "ps5",
        name: "PS5",
        seoTitle: "PS5 de segunda mano: precio real y cuánto pagar",
        description:
            "Cuánto se pide hoy por una PS5 Slim, una PS5 Pro o un mando DualSense de segunda mano, qué precio es un chollo y qué revisar antes de pagar.",
        h1: "¿Cuánto cuesta una PS5 de segunda mano?",
        intro:
            "La PS5 se ha encarecido mucho en segunda mano. En agosto una Slim Digital completa rondaba los 370–400 €; hoy los anuncios piden casi el doble. Antes de comprar, conviene saber qué es lo normal y qué es un chollo de verdad.",
        headline: 0,
        headlineLabel: "lo que se pide de media por una PS5 Slim Digital",
        variants: [
            { name: "PS5 Slim Digital", p25: 700, median: 750, p75: 800, listings: 145 },
            { name: "PS5 Slim con lector", p25: 722, median: 799, p75: 850, listings: 109 },
            { name: "PS5 Pro", p25: 1200, median: 1299, p75: 1400, listings: 115 },
            { name: "Mando DualSense", p25: 45, median: 55, p75: 70, listings: 102 },
        ],
        checks: [
            "Pide un vídeo de la consola encendida con un juego en marcha.",
            "Prueba el mando: los joysticks no deben moverse solos (drift).",
            "Mejor con factura: así puedes usar la garantía que le quede.",
            "Comprueba que el número de serie de la caja coincide con el de la consola.",
            "Si es Digital, pide que la restablezca y cierre su cuenta de PlayStation.",
        ],
        warnings: [
            "Un precio muy por debajo de lo normal y prisa por cerrar.",
            "Te pide pagar por Bizum o transferencia antes de verla.",
            "Fotos de catálogo en lugar de fotos de la consola real.",
            "«Nueva y precintada» al precio de una usada.",
        ],
        alertSearch: "PS5 Slim Digital",
        faq: [
            {
                question: "¿Qué PS5 me compro, Digital o con lector?",
                answer: "Si piensas comprar juegos de segunda mano, con lector: los juegos físicos usados se compran y se revenden. La Digital solo funciona con juegos descargados de la tienda de PlayStation.",
            },
        ],
    },
    {
        slug: "nintendo-switch",
        name: "Nintendo Switch",
        seoTitle: "Nintendo Switch de segunda mano: precio de OLED, Lite y Switch 2",
        description:
            "Cuánto se pide hoy por una Nintendo Switch OLED, Lite o Switch 2 de segunda mano, qué precio es un chollo y qué revisar antes de pagar.",
        h1: "¿Cuánto cuesta una Nintendo Switch de segunda mano?",
        intro:
            "En segunda mano conviven tres consolas muy distintas: la Lite, que solo es portátil; la OLED; y la nueva Switch 2. Hoy una OLED se anuncia por la mitad que una Switch 2.",
        headline: 0,
        headlineLabel: "lo que se pide de media por una Switch OLED",
        variants: [
            { name: "Switch OLED", p25: 190, median: 200, p75: 250, listings: 123 },
            { name: "Switch Lite", p25: 99, median: 104, p75: 134, listings: 96 },
            { name: "Switch 2", p25: 368, median: 395, p75: 420, listings: 65 },
        ],
        checks: [
            "Prueba los joysticks de los Joy-Con: el drift es la avería más común.",
            "En la Lite los mandos van integrados, así que el drift se arregla peor.",
            "Comprueba que trae el dock y el cargador originales.",
            "Pide que desvincule su cuenta de Nintendo antes de dártela.",
            "Mira la pantalla con fondo blanco y negro para ver rayas o manchas.",
        ],
        warnings: [
            "Consola «flasheada» o «con juegos instalados»: Nintendo puede bloquearla para jugar online.",
            "Un precio muy por debajo de lo normal y prisa por cerrar.",
            "Te pide pagar fuera de la app antes de verla.",
        ],
        alertSearch: "Nintendo Switch OLED",
        faq: [
            {
                question: "¿Merece la pena una Switch Lite de segunda mano?",
                answer: "Sí, si solo vas a jugar en portátil. Es la más barata, pero no se conecta a la tele y sus mandos van integrados, así que revisa bien los joysticks antes de pagar.",
            },
        ],
    },
    {
        slug: "iphone",
        name: "iPhone",
        seoTitle: "iPhone de segunda mano: precio real del 12, 13, 14 y 15",
        description:
            "Cuánto se pide hoy por un iPhone 12, 13, 13 Pro, 14 o 15 de segunda mano, qué precio es un chollo y qué comprobar antes de pagar.",
        h1: "¿Cuánto cuesta un iPhone de segunda mano?",
        intro:
            "Entre dos iPhone iguales, lo que más cambia el precio es la salud de la batería, la capacidad y si tiene alguna pieza cambiada. Estos son los precios que se piden hoy por los modelos más buscados.",
        headline: 1,
        headlineLabel: "lo que se pide de media por un iPhone 13",
        variants: [
            { name: "iPhone 12", p25: 131, median: 158, p75: 180, listings: 48 },
            { name: "iPhone 13", p25: 200, median: 240, p75: 250, listings: 85 },
            { name: "iPhone 13 Pro", p25: 280, median: 320, p75: 354, listings: 44 },
            { name: "iPhone 14", p25: 269, median: 290, p75: 338, listings: 46 },
            { name: "iPhone 15", p25: 350, median: 395, p75: 422, listings: 73 },
        ],
        checks: [
            "Mira la salud de la batería en Ajustes, apartado Batería. Por debajo del 80 % toca cambiarla pronto.",
            "En Ajustes › General › Información aparece si tiene pantalla, batería o cámara no originales.",
            "Que cierre su sesión de iCloud delante de ti y desactive «Buscar».",
            "Comprueba Face ID, cámaras, altavoces y que coge cobertura con tu SIM.",
            "Las capacidades van mezcladas: uno de 256 GB suele pedirse más caro.",
        ],
        warnings: [
            "«Bloqueado por iCloud» o «para piezas» a precio de uno bueno.",
            "El IMEI de la caja no coincide con el del móvil.",
            "No quiere enseñártelo encendido ni que lo pruebes.",
            "Te pide pagar por adelantado fuera de la app.",
        ],
        alertSearch: "iPhone 13",
        faq: [
            {
                question: "¿Qué iPhone de segunda mano compensa más?",
                answer: "Depende del presupuesto, pero el iPhone 13 suele ser el punto dulce: cuesta bastante menos que un 15 y sigue recibiendo actualizaciones. Fíjate más en la batería que en el modelo.",
            },
        ],
    },
    {
        slug: "bicicleta-electrica",
        name: "Bici eléctrica",
        seoTitle: "Bicicleta eléctrica de segunda mano: precio real y qué revisar",
        description:
            "Cuánto se pide hoy por una bicicleta eléctrica plegable, urbana o de montaña de segunda mano, qué precio es un chollo y cómo revisar la batería.",
        h1: "¿Cuánto cuesta una bicicleta eléctrica de segunda mano?",
        intro:
            "Una plegable para ir al trabajo y una eléctrica de montaña no tienen nada que ver, y por eso los precios varían tanto. En todas, lo que más pesa es la batería: cambiarla puede costar una parte importante de lo que pagas por la bici.",
        headline: 1,
        headlineLabel: "lo que se pide de media por una eléctrica urbana",
        variants: [
            { name: "Plegable", p25: 300, median: 450, p75: 650, listings: 142 },
            { name: "Urbana o de paseo", p25: 450, median: 590, p75: 800, listings: 123 },
            { name: "Montaña (eMTB)", p25: 700, median: 1100, p75: 1727, listings: 83, note: "Mucha diferencia entre marcas: compara con el mismo modelo." },
        ],
        checks: [
            "Pregunta la edad de la batería y la autonomía real que le queda.",
            "Que incluya el cargador original y la llave de la batería.",
            "Pruébala en marcha con todos los niveles de asistencia.",
            "Pide la factura: es la mejor forma de evitar una bici robada.",
            "Comprueba que el número de cuadro no está limado.",
        ],
        warnings: [
            "Sin factura, sin llave de la batería o sin cargador.",
            "Una bici de marca muy por debajo de lo normal.",
            "No te deja probarla ni verla en persona.",
        ],
        alertSearch: "bicicleta eléctrica",
        faq: [
            {
                question: "¿Cuánto dura la batería de una bici eléctrica?",
                answer: "Depende del uso y de cómo se ha cargado, pero con los años pierde autonomía. Por eso conviene preguntar cuántos kilómetros hace ahora con una carga y no fiarse solo de la ficha del fabricante.",
            },
        ],
    },
    {
        slug: "ikea",
        name: "Muebles de IKEA",
        seoTitle: "Muebles de IKEA de segunda mano: precios reales",
        description:
            "Cuánto se pide hoy por una Kallax, una cómoda Malm, una Billy o un sofá Kivik o Friheten de segunda mano, y qué revisar antes de llevártelo.",
        h1: "¿Cuánto cuestan los muebles de IKEA de segunda mano?",
        intro:
            "Los muebles de IKEA se revenden muchísimo y suelen anunciarse muy por debajo de su precio en tienda. Estos son los precios que se piden hoy por los más buscados.",
        headline: 0,
        headlineLabel: "lo que se pide de media por una estantería Kallax",
        variants: [
            { name: "Estantería Kallax", p25: 20, median: 30, p75: 50, listings: 135, note: "Todas las medidas: el precio cambia mucho entre una 2x2 y una 4x4." },
            { name: "Cómoda Malm", p25: 40, median: 60, p75: 80, listings: 77 },
            { name: "Librería Billy", p25: 25, median: 30, p75: 40, listings: 88 },
            { name: "Sillón Poäng", p25: 20, median: 30, p75: 45, listings: 142 },
            { name: "Sofá Kivik", p25: 160, median: 220, p75: 310, listings: 73 },
            { name: "Sofá cama Friheten", p25: 170, median: 228, p75: 298, listings: 148 },
        ],
        checks: [
            "Pregunta si está montado y si puedes desmontarlo allí: muchas cosas no caben enteras en un coche.",
            "Que esté toda la tornillería; las piezas sueltas se encuentran, pero es otro viaje.",
            "Mira las esquinas y la base: el aglomerado hinchado por humedad no tiene arreglo.",
            "En sofás, pregunta si las fundas se quitan y se pueden lavar.",
            "Lleva las medidas del hueco donde va a ir.",
        ],
        warnings: [
            "Te pide pagar por adelantado un envío de mueble grande fuera de la app.",
            "Las fotos no son del mueble real o están sacadas de la web de IKEA.",
        ],
        alertSearch: "Kallax",
        faq: [
            {
                question: "¿Se puede revender un mueble de IKEA?",
                answer: "Sí. «IKEA segunda mano» es una de las búsquedas de segunda mano más habituales en España, con unas 18.000 al mes. Si lo pones en la parte baja del rango, tendrás interesados.",
            },
        ],
    },
];
