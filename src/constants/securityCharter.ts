import type { LegalSection } from '@/types/legal';

export const SECURITY_CHARTER_VERSION = '10 juin 2026';

export const SECURITY_CHARTER_SECTIONS: LegalSection[] = [
  {
    id: 'engagement',
    title: 'Notre engagement',
    intro:
      "Pompo a été conçu pour permettre aux familles de créer du lien social, organiser des playdates, découvrir des activités adaptées aux enfants et partager des expériences positives dans un environnement bienveillant.",
    bullets: [
      'La sécurité des enfants et des familles constitue la priorité absolue de Pompo.',
      "Tous les utilisateurs s'engagent à respecter les présentes règles lors de l'utilisation de la plateforme.",
    ],
  },
  {
    id: 'vigilance',
    title: 'Principe de vigilance parentale',
    intro:
      "Pompo n'est pas un service de garde d'enfants. Pompo n'assure aucune surveillance physique lors des rencontres organisées via la plateforme. Chaque parent demeure seul responsable :",
    bullets: [
      'De ses enfants.',
      'De leur sécurité.',
      'De leur supervision.',
      'De leurs déplacements.',
      'De leurs interactions avec d\'autres personnes.',
    ],
    footer:
      "L'utilisation de Pompo ne transfère jamais cette responsabilité à Pompo ou à ses partenaires.",
  },
  {
    id: 'rencontres',
    title: 'Rencontres physiques',
    intro: "Lorsqu'une rencontre est organisée via Pompo :",
    bullets: [
      'Les parents doivent rester vigilants.',
      'Les informations communiquées doivent être exactes.',
      'Le lieu de rencontre doit être adapté aux enfants.',
      'Les participants doivent adopter un comportement respectueux.',
    ],
    footer:
      'Pour une première rencontre, Pompo recommande : un lieu public, un espace fréquenté, un parc, une ludothèque ou un café familial, et la présence des parents.',
  },
  {
    id: 'protection',
    title: 'Protection des enfants',
    intro: 'Il est strictement interdit de :',
    bullets: [
      'Exploiter un enfant.',
      'Harceler un enfant.',
      'Intimider un enfant.',
      'Diffuser des contenus mettant en danger un enfant.',
      'Solliciter directement un enfant.',
      'Tenter d\'obtenir des informations personnelles concernant un enfant.',
    ],
    footer:
      'Tout comportement de cette nature peut entraîner : la suppression immédiate du compte, un signalement aux autorités compétentes et la conservation des preuves nécessaires aux enquêtes.',
  },
  {
    id: 'medias',
    title: 'Photographies et vidéos',
    intro:
      'Les utilisateurs demeurent responsables des contenus qu\'ils publient. Avant de publier une photographie contenant un mineur, l\'utilisateur doit disposer des autorisations nécessaires. Il est interdit de publier :',
    bullets: [
      'Des photographies humiliantes.',
      'Des contenus dégradants.',
      'Des contenus à caractère sexuel.',
      'Des contenus susceptibles de porter atteinte à la dignité d\'un enfant.',
    ],
    footer:
      'Pompo se réserve le droit de supprimer immédiatement tout contenu jugé dangereux ou inapproprié.',
  },
  {
    id: 'donnees',
    title: 'Informations personnelles',
    intro: 'Pour protéger les familles, il est déconseillé de publier :',
    bullets: [
      'Une adresse privée.',
      'Un numéro de téléphone d\'un enfant.',
      'L\'établissement scolaire fréquenté.',
      'Des données médicales.',
      'Toute information permettant d\'identifier précisément un enfant.',
    ],
    footer:
      'Les utilisateurs doivent faire preuve de prudence lorsqu\'ils communiquent des informations personnelles.',
  },
  {
    id: 'signalement',
    title: 'Signalement',
    intro: 'Chaque utilisateur dispose d\'outils permettant de signaler :',
    bullets: [
      'Un utilisateur.',
      'Un message.',
      'Un commentaire.',
      'Une publication.',
      'Un salon.',
      'Une activité.',
      'Un playdate.',
    ],
    footer: 'Les signalements sont examinés par l\'équipe Pompo dans les meilleurs délais.',
  },
  {
    id: 'blocage',
    title: 'Blocage',
    intro: 'Tout utilisateur peut bloquer un autre utilisateur. Le blocage empêche notamment :',
    bullets: [
      'L\'envoi de messages.',
      'La consultation de certaines informations.',
      'Certaines interactions au sein de la plateforme.',
    ],
  },
  {
    id: 'moderation',
    title: 'Modération',
    intro: 'Pompo applique une politique de tolérance zéro concernant :',
    bullets: [
      'Les violences et les menaces.',
      'Les comportements prédateurs.',
      'Les contenus sexuels impliquant des mineurs.',
      'Le harcèlement et la discrimination.',
    ],
    footer:
      'Les contenus peuvent être examinés manuellement ou automatiquement afin de garantir la sécurité de la communauté.',
  },
  {
    id: 'autorites',
    title: 'Coopération avec les autorités',
    intro:
      'Lorsque la loi l\'impose ou lorsqu\'un danger sérieux est identifié, Pompo pourra transmettre certaines informations aux autorités compétentes afin de protéger les utilisateurs et les enfants.',
  },
  {
    id: 'acceptation',
    title: 'Acceptation',
    intro:
      "L'inscription sur Pompo implique l'acceptation complète de la présente Charte de Sécurité des Familles et des Enfants.",
  },
];

export const SECURITY_HIGHLIGHTS = [
  {
    icon: 'lock' as const,
    fallback: '🔒',
    title: 'Vigilance parentale',
    description: 'Les parents restent responsables de leurs enfants à tout moment.',
  },
  {
    icon: 'verified' as const,
    fallback: '✓',
    title: 'Tolérance zéro',
    description: 'Harcèlement, menaces et comportements prédateurs sont bannis.',
  },
  {
    icon: 'group' as const,
    fallback: '🛡️',
    title: 'Signalement & blocage',
    description: 'Des outils simples pour protéger votre famille au quotidien.',
  },
] as const;
