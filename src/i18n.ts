import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  fr: {
    translation: {
      nav: {
        features: "Fonctionnalités",
        pricing: "Tarifs",
        ambassadors: "Ambassadeurs",
        faq: "FAQ",
        login: "Se connecter",
        cta: "Essayer gratuit",
      },
      hero: {
        badge: "Made in Côte d'Ivoire",
        title1: "Le carnet du commerçant,",
        title2: "version mobile.",
        subtitle:
          "KOBINA-PRO remplace ton cahier de gestion. Vends, suis ton stock, gère tes crédits — même sans bonne connexion.",
        ctaPrimary: "Commencer gratuitement",
        ctaSecondary: "Voir la démo",
        proof: "Conçu pour maquis, bars, restaurants & vendeurs",
      },
      stats: {
        offline: "Mode hors-ligne",
        offlineDesc: "Vends sans réseau",
        light: "Léger",
        lightDesc: "Marche sur Android bas de gamme",
        simple: "Simple",
        simpleDesc: "Aussi facile que WhatsApp",
      },
      features: {
        kicker: "Tout-en-un",
        title: "Tout ton commerce dans la poche",
        subtitle: "Une seule app pour gérer ventes, stock, crédits et équipe.",
        items: {
          sales: { title: "Ventes éclair", desc: "Encaisse en 3 clics. Espèces, mobile money ou crédit." },
          stock: { title: "Stock automatique", desc: "Décrémentation après chaque vente. Alertes de rupture." },
          receipts: { title: "Reçus WhatsApp", desc: "Génère et partage un reçu PDF en un tap." },
          dashboard: { title: "Tableau de bord", desc: "CA du jour, top produits, performances en direct." },
          credit: { title: "Crédits clients", desc: "Suis les dettes, envoie des rappels, encaisse partiel." },
          team: { title: "Multi-gérants", desc: "Le propriétaire suit ses gérants à distance." },
        },
      },
      how: {
        kicker: "En 3 étapes",
        title: "Démarre en moins de 5 minutes",
        steps: {
          one: { title: "Crée ton compte", desc: "Avec ton numéro de téléphone. Pas besoin d'email." },
          two: { title: "Ajoute tes produits", desc: "Une liste rapide ou des boutons visuels." },
          three: { title: "Encaisse & analyse", desc: "Vends, suis ton CA, prends de meilleures décisions." },
        },
      },
      pricing: {
        kicker: "Tarifs",
        title: "Un prix pour chaque commerce",
        subtitle: "Paiement par mobile money. Annulation à tout moment.",
        monthly: "/ mois",
        cta: "Choisir",
        popular: "Le plus populaire",
        plans: {
          free: { name: "Gratuit", price: "0 FCFA", desc: "Pour démarrer", features: ["Jusqu'à 30 ventes/jour", "1 utilisateur", "Stock simple", "Reçus WhatsApp"] },
          basic: { name: "Basic", price: "3 000 FCFA", desc: "Pour commerces actifs", features: ["Ventes illimitées", "2 gérants", "Crédits clients", "Dépenses", "Tableau de bord"] },
          pro: { name: "Pro", price: "7 500 FCFA", desc: "Pour propriétaires multi-sites", features: ["Tout Basic +", "Gérants illimités", "Multi-points de vente", "Suivi à distance", "Chatbot Chloé"] },
        },
      },
      ambassadors: {
        kicker: "Programme",
        title: "Deviens ambassadeur KOBINA-PRO",
        subtitle: "Parle de l'app autour de toi, gagne 20% sur le premier paiement de chaque commerçant inscrit.",
        bullet1: "Code de parrainage unique",
        bullet2: "Paiement par mobile money",
        bullet3: "Suivi de tes gains en temps réel",
        cta: "Rejoindre le programme",
      },
      faq: {
        title: "Questions fréquentes",
        items: [
          { q: "Ça marche sans internet ?", a: "Oui. Tu enregistres tes ventes hors-ligne, tout se synchronise dès que la connexion revient." },
          { q: "Quels téléphones sont compatibles ?", a: "Tous les Android récents et la plupart des modèles bas de gamme. Une version iOS arrive bientôt." },
          { q: "Comment je paie l'abonnement ?", a: "Par mobile money (Orange Money, MTN, Wave, Moov). Pas besoin de carte bancaire." },
          { q: "Mes données sont-elles en sécurité ?", a: "Oui. Sauvegarde automatique chiffrée. Toi seul accèdes à tes données." },
        ],
      },
      finalCta: {
        title: "Prêt à laisser tomber le cahier ?",
        subtitle: "Rejoins les commerçants qui boostent déjà leur business avec KOBINA-PRO.",
        cta: "Commencer gratuitement",
      },
      footer: {
        tagline: "Le POS pensé pour l'Afrique.",
        product: "Produit",
        company: "Entreprise",
        legal: "Légal",
        rights: "Tous droits réservés.",
      },
    },
  },
  en: {
    translation: {
      nav: {
        features: "Features",
        pricing: "Pricing",
        ambassadors: "Ambassadors",
        faq: "FAQ",
        login: "Sign in",
        cta: "Try for free",
      },
      hero: {
        badge: "Made in Côte d'Ivoire",
        title1: "The merchant's notebook,",
        title2: "now mobile.",
        subtitle:
          "KOBINA-PRO replaces your paper ledger. Sell, track stock, manage credit — even with poor connection.",
        ctaPrimary: "Start for free",
        ctaSecondary: "Watch demo",
        proof: "Built for bars, restaurants & street vendors",
      },
      stats: {
        offline: "Offline mode",
        offlineDesc: "Sell without network",
        light: "Lightweight",
        lightDesc: "Runs on entry-level Android",
        simple: "Simple",
        simpleDesc: "As easy as WhatsApp",
      },
      features: {
        kicker: "All-in-one",
        title: "Your whole business in your pocket",
        subtitle: "One app for sales, stock, credit and team.",
        items: {
          sales: { title: "Lightning sales", desc: "Check out in 3 taps. Cash, mobile money or credit." },
          stock: { title: "Auto stock", desc: "Decrements after each sale. Low-stock alerts." },
          receipts: { title: "WhatsApp receipts", desc: "Generate and share a PDF receipt in one tap." },
          dashboard: { title: "Dashboard", desc: "Daily revenue, top products, live performance." },
          credit: { title: "Customer credit", desc: "Track debts, send reminders, accept partial payments." },
          team: { title: "Multi-managers", desc: "Owners track managers remotely." },
        },
      },
      how: {
        kicker: "3 steps",
        title: "Get started in under 5 minutes",
        steps: {
          one: { title: "Create your account", desc: "Just your phone number. No email needed." },
          two: { title: "Add your products", desc: "Quick list or visual buttons." },
          three: { title: "Sell & analyze", desc: "Sell, track revenue, make better decisions." },
        },
      },
      pricing: {
        kicker: "Pricing",
        title: "A plan for every shop",
        subtitle: "Pay with mobile money. Cancel anytime.",
        monthly: "/ month",
        cta: "Choose",
        popular: "Most popular",
        plans: {
          free: { name: "Free", price: "0 FCFA", desc: "To get started", features: ["Up to 30 sales/day", "1 user", "Simple stock", "WhatsApp receipts"] },
          basic: { name: "Basic", price: "3,000 FCFA", desc: "For active shops", features: ["Unlimited sales", "2 managers", "Customer credit", "Expenses", "Dashboard"] },
          pro: { name: "Pro", price: "7,500 FCFA", desc: "For multi-site owners", features: ["Everything in Basic +", "Unlimited managers", "Multi-locations", "Remote monitoring", "Chloé chatbot"] },
        },
      },
      ambassadors: {
        kicker: "Program",
        title: "Become a KOBINA-PRO ambassador",
        subtitle: "Spread the word, earn 20% on every new merchant's first payment.",
        bullet1: "Unique referral code",
        bullet2: "Paid via mobile money",
        bullet3: "Real-time earnings tracking",
        cta: "Join the program",
      },
      faq: {
        title: "Frequently asked questions",
        items: [
          { q: "Does it work without internet?", a: "Yes. Record sales offline, everything syncs when connection returns." },
          { q: "Which phones are supported?", a: "All recent Android and most entry-level models. iOS coming soon." },
          { q: "How do I pay?", a: "By mobile money (Orange Money, MTN, Wave, Moov). No bank card needed." },
          { q: "Is my data safe?", a: "Yes. Automatic encrypted backup. Only you access your data." },
        ],
      },
      finalCta: {
        title: "Ready to ditch the paper notebook?",
        subtitle: "Join merchants already boosting their business with KOBINA-PRO.",
        cta: "Start for free",
      },
      footer: {
        tagline: "POS built for Africa.",
        product: "Product",
        company: "Company",
        legal: "Legal",
        rights: "All rights reserved.",
      },
    },
  },
};

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: "fr",
      supportedLngs: ["fr", "en"],
      interpolation: { escapeValue: false },
      detection: {
        order: ["localStorage", "navigator"],
        caches: ["localStorage"],
      },
    });
}

export default i18n;
