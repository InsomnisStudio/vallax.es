import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n";
import BiciPaseo from "../images/everyday/bici-paseo.jpg";
import Chaqueta from "../images/everyday/chaqueta.jpg";
import Mesa from "../images/everyday/mesa.jpg";
import Camara from "../images/everyday/camara.jpg";
import Switch from "../images/everyday/switch.jpg";
import Tocadiscos from "../images/everyday/tocadiscos.jpg";
import Carrito from "../images/everyday/carrito.jpg";

// The example listing each platform and use-case page shows: a real
// second-hand photo with the alert Vallax would send for it.
export interface SeoPhoto {
    image: ImageMetadata;
    platform: string;
    item: Record<Locale, string>;
    price: string;
    city: string;
    position?: string;
}

const same = (name: string): Record<Locale, string> => ({ es: name, en: name, fr: name, it: name, pl: name });

export const seoPhotos: Record<string, SeoPhoto> = {
    "wallapop-alerts": {
        image: BiciPaseo,
        platform: "Wallapop",
        item: { es: "Bici de paseo con cesta", en: "City bike with basket", fr: "Vélo de ville avec panier", it: "Bici da passeggio con cestino", pl: "Rower miejski z koszykiem" },
        price: "60 €",
        city: "Valencia",
    },
    "vinted-alerts": {
        image: Chaqueta,
        platform: "Vinted",
        item: { es: "Chaqueta vaquera, talla M", en: "Denim jacket, size M", fr: "Veste en jean, taille M", it: "Giacca di jeans, taglia M", pl: "Kurtka jeansowa, rozmiar M" },
        price: "8 €",
        city: "Bilbao",
        position: "50% 30%",
    },
    "milanuncios-alerts": {
        image: Mesa,
        platform: "Milanuncios",
        item: { es: "Mesa redonda con 4 sillas", en: "Round table with 4 chairs", fr: "Table ronde et 4 chaises", it: "Tavolo rotondo con 4 sedie", pl: "Okrągły stół z 4 krzesłami" },
        price: "40 €",
        city: "Madrid",
    },
    "todocoleccion-alerts": {
        image: Camara,
        platform: "Todocolección",
        item: same("Pentax K1000"),
        price: "60 €",
        city: "Zaragoza",
    },
    "for-resellers": {
        image: Switch,
        platform: "Wallapop",
        item: same("Nintendo Switch"),
        price: "80 €",
        city: "Málaga",
    },
    "for-collectors": {
        image: Tocadiscos,
        platform: "Todocolección",
        item: { es: "Tocadiscos vintage", en: "Vintage record player", fr: "Platine vinyle vintage", it: "Giradischi vintage", pl: "Gramofon vintage" },
        price: "30 €",
        city: "Granada",
    },
    "for-bargain-hunters": {
        image: Carrito,
        platform: "Wallapop",
        item: { es: "Carrito de bebé", en: "Baby stroller", fr: "Poussette", it: "Passeggino", pl: "Wózek dziecięcy" },
        price: "90 €",
        city: "Madrid",
        position: "70% 60%",
    },
};
