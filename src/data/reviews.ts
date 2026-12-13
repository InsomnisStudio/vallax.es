import type { Locale } from "../i18n";

export const googlePlayUrl =
    "https://play.google.com/store/apps/details?id=com.insomnis.vallax";

export const featuredReviews = [
    {
        author: "Ivan Brotons Portero",
        rating: 5,
        datePublished: "2026-08-07",
        body: "tiene mucho potencial!",
        language: "es",
    },
    {
        author: "Rìta Rowe",
        rating: 5,
        datePublished: "2026-08-04",
        body: "It is very fast at finding opportunities so you don't waste your time",
        language: "en",
    },
    {
        author: "Darel Chaviano",
        rating: 5,
        datePublished: "2026-08-04",
        body: "10/10 la recomendaba",
        language: "es",
    },
] as const;

export const reviewsUi: Record<
    Locale,
    {
        title: string;
        // Only for locales whose App Store storefront actually has ratings.
        appStoreRating?: { value: string; label: string };
    }
> = {
    es: {
        title: "Lo que dicen quienes ya la usan",
        appStoreRating: { value: "5,0", label: "en el App Store" },
    },
    en: { title: "What people who use it say" },
    fr: { title: "Ce qu'en disent ceux qui l'utilisent" },
    it: { title: "Cosa dice chi la usa già" },
    pl: { title: "Co mówią użytkownicy" },
};
