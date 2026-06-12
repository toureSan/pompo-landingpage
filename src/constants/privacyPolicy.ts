import type { LegalSection } from '@/types/legal';

export const PRIVACY_POLICY_VERSION = '10 juin 2026';

export const PRIVACY_POLICY_SUBTITLE =
  'Conforme au Règlement Général sur la Protection des Données (RGPD) et à la Loi fédérale suisse sur la protection des données (LPD)';

export const PRIVACY_POLICY_SECTIONS: LegalSection[] = [
  {
    id: 'introduction',
    title: '1. Introduction',
    intro:
      'La protection de votre vie privée et celle de votre famille constitue une priorité essentielle pour Pompo. La présente Politique de Confidentialité décrit la manière dont Pompo collecte, utilise, conserve, protège et partage vos données personnelles lorsque vous utilisez l\'application mobile Pompo, le site internet associé ainsi que l\'ensemble des services proposés. Pompo est une plateforme destinée aux familles permettant notamment :',
    bullets: [
      'D\'organiser des playdates.',
      'De rencontrer d\'autres familles.',
      'De participer à des discussions communautaires.',
      'De découvrir des activités adaptées aux enfants.',
      'D\'accéder à des avantages et offres partenaires.',
    ],
    footer: 'En utilisant Pompo, vous reconnaissez avoir pris connaissance de cette Politique de Confidentialité.',
  },
  {
    id: 'responsable',
    title: '2. Responsable du traitement',
    intro: 'Le responsable du traitement des données personnelles est : Pompo.',
    email: 'contact@pompo.app',
    footer:
      'Le responsable du traitement détermine les finalités et les moyens du traitement de vos données personnelles conformément au RGPD et à la LPD.',
  },
  {
    id: 'donnees-collectees',
    title: '3. Données personnelles collectées',
    subsections: [
      {
        title: '3.1 Informations de compte',
        intro: 'Lors de votre inscription, nous pouvons collecter :',
        bullets: [
          'Nom.',
          'Prénom.',
          'Adresse e-mail.',
          'Photo de profil.',
          'Langue préférée.',
          'Date de création du compte.',
          'Date de naissance (si renseignée).',
          'Informations de connexion via Google, Apple ou tout autre fournisseur d\'identité.',
        ],
      },
      {
        title: '3.2 Informations relatives à votre famille',
        intro: 'Afin de faciliter les rencontres entre familles, vous pouvez renseigner :',
        bullets: [
          'Nombre d\'enfants.',
          'Prénom ou pseudonyme des enfants.',
          'Tranche d\'âge des enfants.',
          'Centres d\'intérêt.',
          'Préférences d\'activités.',
          'Informations facultatives que vous choisissez de partager.',
        ],
        footer: 'Pompo recommande de ne jamais publier d\'informations sensibles concernant les enfants.',
      },
      {
        title: '3.3 Données de géolocalisation',
        intro: 'Avec votre consentement explicite, Pompo peut accéder :',
        bullets: [
          'À votre position approximative.',
          'À votre position précise.',
          'À votre ville.',
          'À votre canton ou région.',
        ],
        footer:
          'Ces informations permettent notamment d\'afficher les familles proches de vous, de suggérer des activités à proximité, de faciliter l\'organisation de playdates et d\'améliorer la pertinence des recommandations. La géolocalisation peut être désactivée à tout moment depuis les paramètres de votre appareil.',
      },
      {
        title: '3.4 Données relatives aux activités',
        intro: 'Lorsque vous utilisez Pompo, nous pouvons enregistrer :',
        bullets: [
          'Les playdates créées.',
          'Les participations à des playdates.',
          'Les inscriptions à des sorties.',
          'Les interactions avec les activités.',
          'Les favoris.',
          'Les commentaires.',
          'Les évaluations laissées après une rencontre.',
        ],
      },
      {
        title: '3.5 Contenus publiés',
        intro: 'Nous collectons les contenus que vous choisissez volontairement de publier :',
        bullets: [
          'Messages privés.',
          'Publications.',
          'Commentaires.',
          'Salons de discussion.',
          'Photographies.',
          'Images.',
          'Descriptions de profils.',
          'Réponses aux autres utilisateurs.',
        ],
      },
      {
        title: '3.6 Données techniques',
        intro: 'Nous collectons automatiquement certaines informations techniques :',
        bullets: [
          'Adresse IP.',
          'Type d\'appareil.',
          'Système d\'exploitation.',
          'Version de l\'application.',
          'Identifiants techniques.',
          'Journaux d\'erreurs.',
          'Données de diagnostic.',
          'Horodatage des connexions.',
        ],
      },
      {
        title: '3.7 Données de paiement',
        bullets: [
          'Pompo ne stocke jamais les numéros complets de carte bancaire.',
          'Les paiements sont traités par des prestataires spécialisés et sécurisés.',
          'Seules les informations nécessaires à la gestion de l\'abonnement sont conservées.',
        ],
      },
    ],
  },
  {
    id: 'finalites',
    title: '4. Finalités du traitement',
    intro: 'Les données personnelles sont utilisées pour :',
    subsections: [
      {
        title: 'Fournir les services Pompo',
        bullets: [
          'Création du compte.',
          'Authentification.',
          'Gestion du profil.',
          'Mise en relation entre familles.',
        ],
      },
      {
        title: 'Organisation des playdates',
        bullets: [
          'Gestion des inscriptions.',
          'Communication entre participants.',
          'Affichage des informations nécessaires à la rencontre.',
        ],
      },
      {
        title: 'Sécurité de la plateforme',
        bullets: [
          'Détection des abus.',
          'Prévention des fraudes.',
          'Modération des contenus.',
          'Traitement des signalements.',
        ],
      },
      {
        title: 'Support utilisateur',
        bullets: [
          'Assistance technique.',
          'Réponse aux demandes.',
          'Résolution des litiges.',
        ],
      },
      {
        title: 'Amélioration des services',
        bullets: [
          'Analyse statistique.',
          'Amélioration de l\'expérience utilisateur.',
          'Développement de nouvelles fonctionnalités.',
        ],
      },
      {
        title: 'Obligations légales',
        bullets: [
          'Respect des obligations légales.',
          'Coopération avec les autorités compétentes lorsque la loi l\'exige.',
        ],
      },
    ],
  },
  {
    id: 'bases-legales',
    title: '5. Bases légales du traitement',
    intro: 'Conformément au RGPD et à la LPD, les traitements reposent notamment sur :',
    subsections: [
      {
        title: 'Exécution du contrat',
        intro: 'Lorsque le traitement est nécessaire à la fourniture des services Pompo.',
      },
      {
        title: 'Consentement',
        intro: 'Pour :',
        bullets: [
          'La géolocalisation.',
          'Les notifications marketing.',
          'Certaines fonctionnalités facultatives.',
        ],
      },
      {
        title: 'Intérêt légitime',
        intro: 'Pour :',
        bullets: [
          'Assurer la sécurité de la plateforme.',
          'Prévenir les comportements abusifs.',
          'Améliorer les services.',
        ],
      },
      {
        title: 'Obligation légale',
        intro: 'Lorsque la loi impose la conservation ou la transmission de certaines informations.',
      },
    ],
  },
  {
    id: 'partage',
    title: '6. Partage des données',
    intro: 'Pompo ne vend jamais les données personnelles des utilisateurs. Les données peuvent être partagées uniquement avec :',
    subsections: [
      {
        title: 'Prestataires techniques',
        bullets: [
          'Hébergement.',
          'Stockage cloud.',
          'Authentification.',
          'Notifications.',
          'Analytics.',
          'Paiement.',
        ],
      },
      {
        title: 'Autorités compétentes',
        intro:
          'Lorsque la loi l\'impose ou lorsqu\'un risque sérieux pour la sécurité des utilisateurs est identifié.',
      },
      {
        title: 'Partenaires',
        intro:
          'Pompo ne transmet pas les données personnelles à des partenaires commerciaux sans votre consentement préalable.',
      },
    ],
  },
  {
    id: 'enfants',
    title: '7. Données concernant les enfants',
    intro:
      'Pompo est destiné aux parents et représentants légaux. Les parents demeurent responsables des informations qu\'ils choisissent de renseigner concernant leurs enfants. Pompo recommande de ne jamais publier :',
    bullets: [
      'Adresse personnelle.',
      'École fréquentée.',
      'Données médicales.',
      'Informations permettant l\'identification précise d\'un enfant.',
    ],
    footer: 'Tout contenu susceptible de mettre un enfant en danger pourra être supprimé sans préavis.',
  },
  {
    id: 'moderation',
    title: '8. Modération et sécurité',
    intro: 'Afin de protéger les familles, Pompo peut mettre en œuvre :',
    bullets: [
      'Des systèmes automatisés de détection.',
      'Des contrôles manuels.',
      'L\'analyse des signalements.',
      'Des mécanismes de blocage.',
      'Des mécanismes de suspension de compte.',
    ],
    footer: 'Ces mesures visent à garantir un environnement sûr et respectueux.',
  },
  {
    id: 'conservation',
    title: '9. Conservation des données',
    intro:
      'Les données sont conservées uniquement pendant la durée nécessaire aux finalités décrites dans cette politique. À titre indicatif :',
    bullets: [
      'Compte actif : pendant toute la durée d\'utilisation.',
      'Données de support : jusqu\'à 3 ans.',
      'Données de sécurité : jusqu\'à 5 ans lorsque nécessaire.',
      'Obligations légales : selon les délais imposés par la loi.',
    ],
  },
  {
    id: 'suppression',
    title: '10. Suppression du compte',
    intro: 'Vous pouvez supprimer votre compte à tout moment depuis l\'application. La suppression du compte entraîne :',
    bullets: [
      'La désactivation du profil.',
      'L\'arrêt des services associés.',
      'La suppression ou l\'anonymisation progressive des données.',
    ],
    footer:
      'Certaines données peuvent être conservées lorsqu\'une obligation légale l\'impose ou lorsqu\'elles sont nécessaires à la défense des droits de Pompo.',
  },
  {
    id: 'transferts',
    title: '11. Transferts internationaux',
    intro:
      'Certaines données peuvent être traitées en dehors de la Suisse ou de l\'Espace Économique Européen. Dans ce cas, Pompo met en œuvre les garanties appropriées prévues par le RGPD et la LPD, notamment :',
    bullets: [
      'Clauses contractuelles types.',
      'Décisions d\'adéquation.',
      'Mesures de sécurité complémentaires.',
    ],
  },
  {
    id: 'droits',
    title: '12. Vos droits',
    intro: 'Selon votre pays de résidence, vous disposez notamment des droits suivants :',
    subsections: [
      { title: 'Droit d\'accès', intro: 'Obtenir une copie des données vous concernant.' },
      { title: 'Droit de rectification', intro: 'Corriger des données inexactes ou incomplètes.' },
      { title: 'Droit à l\'effacement', intro: 'Demander la suppression de certaines données.' },
      { title: 'Droit à la limitation', intro: 'Limiter certains traitements.' },
      { title: 'Droit d\'opposition', intro: 'Vous opposer à certains traitements fondés sur l\'intérêt légitime.' },
      { title: 'Droit à la portabilité', intro: 'Recevoir vos données dans un format structuré.' },
      { title: 'Retrait du consentement', intro: 'Retirer votre consentement à tout moment.' },
    ],
  },
  {
    id: 'reclamations',
    title: '13. Réclamations',
    intro: 'Si vous estimez que vos droits ne sont pas respectés, vous pouvez contacter Pompo à :',
    email: 'contact@pompo.app',
    footer:
      'Vous pouvez également saisir l\'autorité compétente de protection des données de votre pays de résidence. Pour la Suisse : Préposé fédéral à la protection des données et à la transparence (PFPDT). Pour l\'Union européenne : l\'autorité de contrôle compétente de votre État membre.',
  },
  {
    id: 'modifications',
    title: '14. Modifications de la présente politique',
    intro: 'Pompo peut modifier la présente Politique de Confidentialité à tout moment afin :',
    bullets: [
      'De respecter les évolutions légales.',
      'D\'intégrer de nouvelles fonctionnalités.',
      'D\'améliorer la transparence.',
    ],
    footer: 'Les modifications importantes feront l\'objet d\'une information appropriée auprès des utilisateurs.',
  },
  {
    id: 'contact',
    title: '15. Contact',
    intro: 'Pour toute question concernant la protection des données personnelles :',
    email: 'contact@pompo.app',
    footer: 'Dernière mise à jour : 10 juin 2026.',
  },
];
