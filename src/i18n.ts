import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// You will eventually move these into separate JSON files (e.g., locales/en/translation.json)
const resources = {
    en: {
        translation: {
            "nav": { "home": "Home", "legal": "Legal" },
            "hero": {
                "badge": "100% Non-Custodial Technology",
                "title1": "One Wallet.",
                "title2": "Infinite Reach.",
                "subtitle": "Experience the future of borderless payments. Instantly load funds, hold secure digital dollars, and pay global merchants with a single scan—all through a 100% non-custodial technology layer.",
                "ctaPrimary": "Join Waitlist",
                "ctaSecondary": "View Security"
            }
        }
    },
    fr: {
        translation: {
            "nav": { "home": "Accueil", "legal": "Légal" },
            "hero": {
                "badge": "Technologie 100% Non Dépositaire",
                "title1": "Un Portefeuille.",
                "title2": "Portée Infinie.",
                "subtitle": "Découvrez l'avenir des paiements sans frontières. Chargez des fonds instantanément, détenez des dollars numériques sécurisés et payez des marchands du monde entier d'un simple scan.",
                "ctaPrimary": "Rejoindre la liste d'attente",
                "ctaSecondary": "Voir la sécurité"
            }
        }
    },
    es: {
        translation: {
            "nav": { "home": "Inicio", "legal": "Legal" },
            "hero": {
                "badge": "Tecnología 100% Sin Custodia",
                "title1": "Una Billetera.",
                "title2": "Alcance Infinito.",
                "subtitle": "Experimenta el futuro de los pagos sin fronteras. Carga fondos al instante, mantén dólares digitales seguros y paga a comerciantes globales con un solo escaneo.",
                "ctaPrimary": "Unirse a la lista de espera",
                "ctaSecondary": "Ver Seguridad"
            }
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: "en", // Default language
        fallbackLng: "en",
        interpolation: { escapeValue: false }
    });

export default i18n;