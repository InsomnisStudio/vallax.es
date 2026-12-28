// Christmas 2026 campaign: Plus at 50% for the first month. Pro has its 7-day
// free trial instead: on the App Store a plan carries one introductory offer.
// Past `end` the page drops the offer on its own, even without a rebuild.
import type { Locale } from "../i18n";

export const christmas = {
  end: "2027-01-15T23:59:59+01:00",
  // Monthly price for the first month, by plan name.
  firstMonth: { Plus: 1.99 } as Record<string, number>,
};

export const isChristmasLive = (now = new Date()) => now < new Date(christmas.end);

interface ChristmasCopy {
  heroPill: string;
  label: string;
  description: string;
  countdown: string;
  // {price} is the plan's regular monthly price.
  then: string;
  firstMonth: string;
  units: { d: string; h: string; m: string };
}

export const christmasCopy: Record<Locale, ChristmasCopy> = {
  es: {
    heroPill: "Navidad: Plus al 50 % el primer mes",
    label: "Oferta de Navidad",
    description: "50 % de descuento en el primer mes de Plus. Hasta el 15 de enero.",
    countdown: "Termina en",
    then: "después, {price} / mes",
    firstMonth: "el primer mes",
    units: { d: "d", h: "h", m: "min" },
  },
  en: {
    heroPill: "Christmas: Plus 50% off your first month",
    label: "Christmas offer",
    description: "50% off your first month of Plus. Until 15 January.",
    countdown: "Ends in",
    then: "then {price} / month",
    firstMonth: "first month",
    units: { d: "d", h: "h", m: "min" },
  },
  fr: {
    heroPill: "Noël : Plus à -50 % le premier mois",
    label: "Offre de Noël",
    description: "-50 % sur le premier mois de Plus. Jusqu'au 15 janvier.",
    countdown: "Se termine dans",
    then: "ensuite {price} / mois",
    firstMonth: "le premier mois",
    units: { d: "j", h: "h", m: "min" },
  },
  it: {
    heroPill: "Natale: Plus al 50% il primo mese",
    label: "Offerta di Natale",
    description: "50% di sconto sul primo mese di Plus. Fino al 15 gennaio.",
    countdown: "Termina tra",
    then: "poi {price} / mese",
    firstMonth: "il primo mese",
    units: { d: "g", h: "h", m: "min" },
  },
  pl: {
    heroPill: "Święta: Plus o 50% taniej przez pierwszy miesiąc",
    label: "Oferta świąteczna",
    description: "50% zniżki na pierwszy miesiąc Plus. Do 15 stycznia.",
    countdown: "Koniec za",
    then: "potem {price} / mies.",
    firstMonth: "pierwszy miesiąc",
    units: { d: "d", h: "godz.", m: "min" },
  },
};
