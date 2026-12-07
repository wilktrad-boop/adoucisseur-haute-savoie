export interface FAQItem {
  question: string;
  answer: string;
}

import { departementConfig } from "@/config/departement";

export const faqHome: FAQItem[] = [
  {
    question: `Pourquoi installer un adoucisseur d'eau en ${departementConfig.departementName} ?`,
    answer:
      `Entre les eaux du Léman, du lac d'Annecy et des captages de montagne, la ${departementConfig.departementName} présente une eau naturellement calcaire. Un adoucisseur protège vos appareils, évite les dépôts de tartre et améliore votre confort au quotidien.`,
  },
  {
    question: "Combien coûte l'installation d'un adoucisseur ?",
    answer: "Le prix d'un adoucisseur d'eau varie selon plusieurs facteurs : la taille de votre logement, le nombre de personnes dans le foyer, la dureté de l'eau et le modèle choisi. En général, comptez entre 800€ et 2500€ pour l'équipement et l'installation. Comparez gratuitement jusqu'à 3 devis d'installateurs de votre secteur pour choisir la solution adaptée à vos besoins.",
  },
  {
    question: "Faut-il un entretien régulier ?",
    answer: "Oui, un entretien régulier est essentiel pour garantir le bon fonctionnement de votre adoucisseur. Il est recommandé de faire vérifier votre appareil une à deux fois par an, et de recharger le sel régulièrement. Les installateurs proposent généralement des contrats d'entretien adaptés à vos besoins.",
  },
  {
    question: "Combien de temps dure l'installation ?",
    answer: "L'installation d'un adoucisseur d'eau prend généralement entre 2 et 4 heures, selon la complexité de votre installation existante. L'installateur s'occupe de tout : raccordement, réglages et mise en service. Vous pourrez utiliser votre adoucisseur immédiatement après l'installation.",
  },
  {
    question: `Dans quelles villes de la ${departementConfig.departementName} peut-on demander un devis ?`,
    answer:
      `La demande de devis couvre tout le département (${departementConfig.departementNumber}), notamment ${departementConfig.mainCities.slice(0, 6).join(", ")} ainsi que les communes voisines. Elle est transmise à des installateurs de votre secteur.`,
  },
];













