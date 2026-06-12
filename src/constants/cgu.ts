import type { LegalSection } from '@/types/legal';

export const CGU_VERSION = '10 juin 2026';

export const CGU_SECTIONS: LegalSection[] = [
  {
    id: 'preambule',
    title: '1. Préambule',
    intro:
      "Les présentes Conditions Générales d'Utilisation (ci-après les « CGU ») régissent l'accès et l'utilisation de l'application mobile Pompo, de son site internet et des services associés. Pompo est une plateforme communautaire destinée aux familles permettant notamment :",
    bullets: [
      "L'organisation de playdates entre parents.",
      'La découverte d\'activités adaptées aux enfants.',
      'La participation à des salons de discussion.',
      'L\'accès à des offres et avantages partenaires.',
      'L\'échange d\'informations et d\'expériences entre membres.',
    ],
    footer: "L'utilisation de Pompo implique l'acceptation sans réserve des présentes CGU.",
  },
  {
    id: 'definitions',
    title: '2. Définitions',
    subsections: [
      { title: 'Utilisateur', intro: 'Toute personne disposant d\'un compte Pompo.' },
      { title: 'Parent', intro: 'Utilisateur utilisant Pompo dans le cadre de son rôle de parent ou représentant légal d\'un enfant.' },
      { title: 'Enfant', intro: 'Mineur dont les informations sont renseignées par un parent au sein de l\'application.' },
      { title: 'Playdate', intro: 'Rencontre organisée par un utilisateur afin de permettre à plusieurs familles de se retrouver autour d\'une activité ou d\'un moment de convivialité.' },
      { title: 'Sortie', intro: 'Activité ou événement proposé par un professionnel, une association ou référencé par Pompo.' },
      { title: 'Salon', intro: 'Espace de discussion thématique permettant aux utilisateurs d\'échanger autour d\'un sujet commun.' },
      { title: 'Pompo Plus', intro: 'Abonnement premium donnant accès à certaines fonctionnalités ou avantages supplémentaires.' },
    ],
  },
  {
    id: 'acces',
    title: '3. Conditions d\'accès',
    intro:
      "L'utilisation de Pompo est réservée aux personnes âgées d'au moins 18 ans.\n\nEn créant un compte, l'utilisateur certifie :",
    bullets: [
      'Être majeur.',
      'Disposer de la capacité juridique nécessaire.',
      'Fournir des informations exactes.',
      'Agir conformément aux lois applicables.',
    ],
    footer: "Pompo se réserve le droit de demander tout justificatif nécessaire afin de vérifier l'identité d'un utilisateur.",
  },
  {
    id: 'compte',
    title: '4. Création du compte',
    intro: "L'utilisateur peut créer un compte par adresse e-mail, par connexion Google ou par tout autre moyen proposé par Pompo. L'utilisateur est responsable :",
    bullets: [
      'De l\'exactitude des informations fournies.',
      'De la sécurité de ses identifiants.',
      'De toutes les actions réalisées depuis son compte.',
    ],
    footer: "L'utilisateur s'engage à informer immédiatement Pompo en cas d'utilisation non autorisée de son compte.",
  },
  {
    id: 'services',
    title: '5. Description des services',
    intro: 'Pompo propose notamment :',
    subsections: [
      {
        title: 'Organisation de playdates',
        bullets: [
          'Créer des playdates.',
          'Inviter d\'autres familles.',
          'Participer à des playdates existantes.',
          'Communiquer avec les participants.',
        ],
      },
      {
        title: 'Découverte d\'activités',
        bullets: [
          'Des lieux family friendly.',
          'Des sorties.',
          'Des activités récurrentes.',
          'Des événements ponctuels.',
        ],
      },
      {
        title: 'Communauté',
        bullets: [
          'Publier des messages.',
          'Rejoindre des salons.',
          'Commenter des publications.',
          'Échanger avec d\'autres membres.',
        ],
      },
      {
        title: 'Offres partenaires',
        intro: 'Certains utilisateurs peuvent bénéficier d\'avantages négociés avec des partenaires.',
      },
    ],
  },
  {
    id: 'responsabilite-utilisateurs',
    title: '6. Responsabilité des utilisateurs',
    intro: 'Chaque utilisateur demeure seul responsable :',
    bullets: [
      'Des contenus qu\'il publie.',
      'Des informations qu\'il partage.',
      'Des rencontres qu\'il organise.',
      'De ses interactions avec les autres membres.',
    ],
    footer: "L'utilisateur s'engage à adopter un comportement respectueux et bienveillant.",
  },
  {
    id: 'securite-enfants',
    title: '7. Sécurité des enfants',
    intro: 'La sécurité des enfants constitue une priorité essentielle.\n\nChaque parent reste seul responsable :',
    bullets: [
      'De la surveillance de ses enfants.',
      'De leur sécurité.',
      'De leur participation aux activités.',
    ],
    footer:
      "Pompo ne fournit aucun service de garde d'enfants.\n\nPompo ne garantit pas l'identité, le comportement ou la fiabilité des utilisateurs.\n\nLes parents sont invités à faire preuve de vigilance lors des rencontres physiques.",
  },
  {
    id: 'conduite',
    title: '8. Règles de conduite',
    intro: 'Il est interdit de :',
    bullets: [
      'Harceler un utilisateur.',
      'Menacer un utilisateur.',
      'Diffuser des contenus haineux.',
      'Diffuser des contenus discriminatoires.',
      'Usurper l\'identité d\'un tiers.',
      'Publier du contenu sexuel.',
      'Publier du contenu violent.',
      'Promouvoir des activités illégales.',
      'Diffuser des informations personnelles sans consentement.',
    ],
    footer: 'Tout manquement pourra entraîner des sanctions.',
  },
  {
    id: 'contenus',
    title: '9. Contenus publiés',
    intro:
      "L'utilisateur conserve la propriété des contenus qu'il publie. Toutefois, il accorde à Pompo une licence non exclusive permettant :",
    bullets: [
      'L\'hébergement.',
      'L\'affichage.',
      'La diffusion au sein de l\'application.',
      'L\'adaptation technique nécessaire au fonctionnement du service.',
    ],
    footer:
      'Cette licence prend fin lors de la suppression du contenu, sous réserve des obligations légales de conservation.',
  },
  {
    id: 'moderation',
    title: '10. Modération',
    intro: 'Pompo se réserve le droit de :',
    bullets: [
      'Refuser un contenu.',
      'Masquer un contenu.',
      'Supprimer un contenu.',
      'Suspendre un compte.',
      'Supprimer définitivement un compte.',
    ],
    subsections: [
      {
        title: 'Modalités de modération',
        intro: 'La modération peut être réalisée :',
        bullets: [
          'Automatiquement.',
          'Manuellement.',
          'À la suite d\'un signalement.',
        ],
      },
    ],
  },
  {
    id: 'signalement',
    title: '11. Signalement',
    intro: 'Les utilisateurs disposent d\'outils permettant de signaler :',
    bullets: [
      'Un utilisateur.',
      'Un message.',
      'Une publication.',
      'Un salon.',
      'Un playdate.',
      'Un contenu inapproprié.',
    ],
    footer: 'Pompo examine les signalements dans les meilleurs délais.',
  },
  {
    id: 'offres',
    title: '12. Offres partenaires',
    intro: 'Les offres partenaires sont proposées sous la responsabilité de leurs émetteurs. Pompo ne garantit pas :',
    bullets: [
      'Leur disponibilité.',
      'Leur qualité.',
      'Leur maintien dans le temps.',
      'Leur conformité aux attentes de l\'utilisateur.',
    ],
    footer: 'Tout litige relatif à une offre partenaire devra être traité directement avec le partenaire concerné.',
  },
  {
    id: 'pompo-plus',
    title: '13. Abonnement Pompo Plus',
    bullets: [
      'Certaines fonctionnalités peuvent être accessibles uniquement aux abonnés Pompo Plus.',
      'Les conditions tarifaires sont présentées avant toute souscription.',
      'Les abonnements sont gérés par les plateformes de paiement concernées.',
      'Les remboursements sont soumis aux règles de l\'App Store, du Google Play Store ou des prestataires de paiement utilisés.',
    ],
  },
  {
    id: 'suspension',
    title: '14. Suspension et suppression du compte',
    intro: 'Pompo peut suspendre ou supprimer un compte notamment en cas :',
    bullets: [
      'De fraude.',
      'D\'usurpation d\'identité.',
      'De non-respect des présentes CGU.',
      'De comportement mettant en danger d\'autres utilisateurs.',
      'De violation de la loi.',
    ],
    footer: "L'utilisateur peut également supprimer son compte à tout moment depuis l'application.",
  },
  {
    id: 'disponibilite',
    title: '15. Disponibilité du service',
    intro: 'Pompo s\'efforce d\'assurer la disponibilité du service. Toutefois, Pompo ne garantit pas :',
    bullets: [
      'L\'absence d\'interruption.',
      'L\'absence d\'erreur.',
      'La disponibilité permanente du service.',
    ],
    footer: 'Des opérations de maintenance peuvent être réalisées à tout moment.',
  },
  {
    id: 'responsabilite-pompo',
    title: '16. Responsabilité de Pompo',
    intro:
      'Pompo agit comme plateforme de mise en relation. Pompo n\'organise pas directement les rencontres entre utilisateurs. Pompo ne pourra être tenu responsable :',
    bullets: [
      'Des comportements des utilisateurs.',
      'Des incidents survenant lors des rencontres.',
      'Des dommages causés par un utilisateur.',
      'Des informations publiées par des tiers.',
      'Des activités proposées par des partenaires.',
    ],
  },
  {
    id: 'propriete',
    title: '17. Propriété intellectuelle',
    intro:
      'L\'ensemble des éléments composant Pompo est protégé par les lois relatives à la propriété intellectuelle. Toute reproduction non autorisée est interdite.',
  },
  {
    id: 'donnees',
    title: '18. Protection des données',
    intro:
      'Le traitement des données personnelles est régi par la Politique de Confidentialité Pompo. Cette politique fait partie intégrante des présentes CGU.',
  },
  {
    id: 'modification',
    title: '19. Modification des CGU',
    bullets: [
      'Pompo peut modifier les présentes CGU à tout moment.',
      'Les utilisateurs seront informés des modifications importantes.',
      "La poursuite de l'utilisation du service après modification vaut acceptation des nouvelles CGU.",
    ],
  },
  {
    id: 'droit',
    title: '20. Droit applicable et juridiction',
    intro:
      'Les présentes CGU sont régies par le droit suisse. Sous réserve des dispositions légales impératives, tout litige relatif à l\'utilisation de Pompo relève de la compétence exclusive des tribunaux du Canton de Genève.',
  },
  {
    id: 'contact',
    title: '21. Contact',
    intro: 'Pour toute question relative aux présentes CGU :',
    email: 'contact@pompo.app',
  },
];
