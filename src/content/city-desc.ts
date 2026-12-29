import type { City, Service } from "@/lib/domain";
/** Descriptions Google des pages métier + ville : une par page, 155 caractères au plus, avec ce qui distingue la ville. */
const DESC: Record<City, Partial<Record<Service, string>>> = {
  casablanca: {
    nounou: "Nounou ou baby-sitter à Casablanca, d’Anfa à Bouskoura : des horaires pensés avec le trafic et l’école. Rencontrez les profils retenus, puis décidez.",
    menage: "Femme de ménage à Casablanca, en appartement ou en villa : temps plein, demi-journées ou logée. Repères de prix, réponses et demande en ligne.",
    chauffeur: "Chauffeur privé ou familial à Casablanca, pour conduire votre voiture à vos horaires : école, bureau, aéroport. Profils à rencontrer avant décision.",
    cuisine: "Cuisinière à domicile à Casablanca : dîners de semaine, repas des enfants, poisson du marché, réceptions. Décrivez vos menus, rencontrez les profils.",
    jardin: "Jardinier à Casablanca pour jardin, toit ou terrasse : sel, vent et arrosage. Repères de prix au passage ou au mois, et demande en ligne.",
  },
  rabat: {
    nounou: "Nounou ou baby-sitter à Rabat, de Souissi à Hay Riad : langues de la maison, sorties d’école, familles expatriées. Repères de tarifs et rencontre.",
    menage: "Femme de ménage à Rabat, régulière et discrète : quelques heures, temps plein ou jours de réception. Repères de prix et demande en ligne.",
    chauffeur: "Chauffeur privé à Rabat : protocole, trajets d’école, allers-retours vers Casablanca. Précisez votre semaine type et rencontrez les profils retenus.",
    cuisine: "Cuisinière à domicile à Rabat : cuisine marocaine ou légère, réceptions, régimes particuliers. Un essai sur un menu complet aide à bien choisir.",
    jardin: "Jardinier à Rabat, de Souissi à Hay Riad : haies, pelouses et résidences de fonction. Fréquence, matériel, assurance : ce qu’il faut prévoir.",
  },
  marrakech: {
    nounou: "Nounou ou baby-sitter à Marrakech, à l’année ou pendant un séjour : chaleur, piscine, soirées. Repères de tarifs et rencontre avant décision.",
    menage: "Femme de ménage à Marrakech pour villa, riad privé ou résidence secondaire : tadelakt, zellige, patios. Repères de prix et demande en ligne.",
    chauffeur: "Chauffeur privé à Marrakech pour votre résidence : arrivées d’invités, Palmeraie, routes de l’Atlas. À l’année ou pour une mission datée.",
    cuisine: "Cuisinière à domicile ou chef privé à Marrakech : repas de famille, séjours en villa, grandes tablées. Décrivez vos menus et rencontrez les profils.",
    jardin: "Jardinier à Marrakech pour villa ou riad : pelouse, palmiers, oliviers, goutte-à-goutte. Prix au mois, fréquence des passages et demande en ligne.",
  },
  tanger: {
    nounou: "Nounou ou baby-sitter à Tanger, à l’année ou pour l’été : français, darija, espagnol. Préparez la rencontre à distance avant votre arrivée.",
    menage: "Femme de ménage à Tanger : entretien régulier ou maison prête avant votre arrivée d’Europe. Repères de salaire, réponses et demande en ligne.",
    chauffeur: "Chauffeur privé à Tanger : port, gare, aéroport et déplacements professionnels, avec l’espagnol si besoin. Rencontrez les profils retenus.",
    cuisine: "Cuisinière à domicile à Tanger : poisson, cuisine du nord, grandes tablées d’été et ramadan. Fixez vos horaires et rencontrez les profils.",
    jardin: "Jardinier à Tanger : vent d’est, terrains en pente, maison fermée entre deux séjours. Entretien régulier ou remise en état avant l’été.",
  },
};
export const cityDesc = (c: City, s: Service) => DESC[c][s];
