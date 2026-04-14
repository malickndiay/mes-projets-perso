import { MenuItem } from '../core/models/menu.model'

export const MENU_ITEMS: MenuItem[] = [
  // ===========================
  // MENUS SMARTMIFIN - MICROFINANCE
  // ===========================
  {
    key: 'smartmifin',
    label: 'SMARTMIFIN',
    isTitle: true,
  },

  {
    key: 'dashboards',
    icon: 'iconoir-home-simple',
    label: 'Dashboards',
    collapsed: false,
    subMenu: [
      {
        key: 'dashboard-analytics',
        label: 'Tableau de bord',
        url: '/admin/dashboard/tableau-de-bord',
        parentKey: 'dashboards',
      },
      {
        key: 'dashboard-ecommerce',
        label: 'Rapports',
        url: '/admin/dashboard/rapports',
        parentKey: 'dashboards',
      },
    ],
  },

  // 1. MODULE GESTION DES CLIENTS (CRM)
  {
    key: 'crm',
    icon: 'iconoir-community',
    label: 'Gestion des Clients',
    collapsed: true,
    subMenu: [
      {
        key: 'crm-clients',
        label: 'Clients',
        collapsed: true,
        parentKey: 'crm',
        subMenu: [
          {
            key: 'crm-clients-list',
            label: 'Liste des Clients',
            // url: '/crm/clients/list',
            url: 'admin/gestion-clients/clients',
            parentKey: 'crm-clients',
          },


          {
            key: 'crm-clients-segments',
            label: 'Segments Clients',
            url: '/admin/gestion-clients/listSegmentClient',
            parentKey: 'crm-clients',
          },
        ],
      },
      {
        key: 'crm-groupes',
        label: 'Groupes Solidaires',
        collapsed: true,
        parentKey: 'crm',
        subMenu: [
          {
            key: 'crm-groupes-list',
            label: 'Liste des Groupes',
            url: '/admin/gestion-clients/listgroupeSolidarite',
            parentKey: 'crm-groupes',
          },

          {
            key: 'crm-groupes-membres',
            label: 'Gestion des Membres',
            url: '/admin/gestion-clients/listmembreGroupe',
            parentKey: 'crm-groupes',
          },
        ],
      },
      {
        key: 'crm-kyc',
        label: 'KYC & Conformité',
        collapsed: true,
        parentKey: 'crm',
        subMenu: [
          {
            key: 'crm-kyc-profil-risque',
            label: 'Profils de Risque',
            url: '/admin/gestion-clients/listProfilRisqueKyc',
            parentKey: 'crm-kyc',
          },
          {
            key: 'crm-kyc-documents',
            label: 'Documents Justificatifs',
            url: '/crm/kyc/documents',
            parentKey: 'crm-kyc',
          },
          {
            key: 'crm-kyc-sanctions',
            label: 'Filtrage Sanctions',
            url: '/admin/gestion-clients/listSanctionsFiltrage',
            parentKey: 'crm-kyc',
          },
        ],
      },
      {
        key: 'crm-relation',
        label: 'Relation Client',
        collapsed: true,
        parentKey: 'crm',
        subMenu: [
          {
            key: 'crm-reclamations',
            label: 'Réclamations',
            url: '/admin/gestion-clients/listReclamationClient',
            parentKey: 'crm-relation',
          },
          {
            key: 'crm-communications',
            label: 'Historique Communications',
            url: '/admin/gestion-clients/listHistorique',
            parentKey: 'crm-relation',
          },
          {
            key: 'crm-consentements',
            label: 'Consentements',
            url: '/admin/gestion-clients/listConsentementClient',
            parentKey: 'crm-relation',
          },
        ],
      },
    ],
  },

  // 2. MODULE PRODUITS FINANCIERS
  {
    key: 'produits',
    icon: 'iconoir-wallet',
    label: 'Produits Financiers',
    collapsed: true,
    subMenu: [
      {
        key: 'produits-credits',
        label: 'Produits de Crédit',
        collapsed: true,
        parentKey: 'produits',
        subMenu: [
          {
            key: 'produits-credits-list',
            label: 'Liste Produits Crédit',
            url: '/admin/produit-financiers/produits-credit',
            parentKey: 'produits-credits',
          },
          // {
          //   key: 'produits-credits-create',
          //   label: 'Créer Produit Crédit',
          //   url: '/produits/credits/create',
          //   parentKey: 'produits-credits',
          // },
          {
            key: 'produits-credits-grille-frais',
            label: 'Grille de Frais',
            url: '/admin/produit-financiers/grille-frais',

            parentKey: 'produits-credits',
          },
        ],
      },
      {
        key: 'produits-epargne',
        label: "Produits d'Épargne",
        collapsed: true,
        parentKey: 'produits',
        subMenu: [
          {
            key: 'produits-epargne-list',
            label: 'Liste Produits Épargne',
            url: '/admin/produit-financiers/produits-epargne',
            parentKey: 'produits-epargne',
          },
          // {
          //   key: 'produits-epargne-create',
          //   label: 'Créer Produit Épargne',
          //   url: '/produits/epargne/create',
          //   parentKey: 'produits-epargne',
          // },
          {
            key: 'produits-dat',
            label: 'Dépôts à Terme (DAT)',
            url: '/admin/produit-financiers/produit-dat',
            parentKey: 'produits-epargne',
          },
        ],
      },
      {
        key: 'produits-tontine',
        label: 'Tontines',
        url: '/admin/produit-financiers/produits-tontine',
        parentKey: 'produits',
      },
      {
        key: 'produits-parametrage',
        label: 'Paramétrage',
        collapsed: true,
        parentKey: 'produits',
        subMenu: [
          {
            key: 'produits-taux',
            label: 'Modèles de Taux',
            url: '/admin/produit-financiers/modele-taux',
            parentKey: 'produits-parametrage',
          },
          {
            key: 'produits-frais',
            label: 'Types de Frais',
            url: '/admin/produit-financiers/type-frais',
            parentKey: 'produits-parametrage',
          },
          {
            key: 'produits-periodicites',
            label: 'Périodicités',
            url: '/admin/produit-financiers/periodicite',
            parentKey: 'produits-parametrage',
          },
        ],
      },
    ],
  },

  // 3. MODULE OCTROI DE CRÉDIT
  {
    key: 'octroi-credit',
    icon: 'iconoir-bookmark',
    label: 'Octroi de Crédit',
    collapsed: true,
    badge: {
      text: 'important',
      variant: 'danger',
    },
    subMenu: [
      {
        key: 'octroi-demandes',
        label: 'Demandes de Crédit',
        collapsed: true,
        url: 'admin/octroi-credit/demande-credit',
        parentKey: 'octroi-credit',
        //subMenu: [
          // {
          //   key: 'octroi-demandes-list',
          //   label: 'Toutes les Demandes',
          //   url: 'admin/octroi-credit/demande-credit',
          //   parentKey: 'octroi-demandes',
          // },
          // {
          //   key: 'octroi-demandes-create',
          //   label: 'Nouvelle Demande',
          //   url: '/octroi/demandes/create',
          //   parentKey: 'octroi-demandes',
          // },
          // {
          //   key: 'octroi-demandes-en-cours',
          //   label: 'En Instruction',
          //   url: '/octroi/demandes/en-cours',
          //   parentKey: 'octroi-demandes',
          // },
          // {
          //   key: 'octroi-demandes-create',
          //   label: 'Nouvelle Demande',
          //   url: '/octroi/demandes/create',
          //   parentKey: 'octroi-demandes',
          // },
          // {
          //   key: 'octroi-demandes-en-cours',
          //   label: 'En Instruction',
          //   url: '/octroi/demandes/en-cours',
          //   parentKey: 'octroi-demandes',
          // },
        //],
      },
      {
        key: 'octroi-evaluation',
        label: 'Évaluation Financière',
        collapsed: true,
        url: 'admin/octroi-credit/evaluation-financiere',
        parentKey: 'octroi-credit',
        //subMenu: [
          // {
          //   key: 'octroi-evaluation-list',
          //   label: 'Évaluations',
          //   // url: '/octroi/evaluation/list',
          //   url: 'admin/octroi-credit/evaluation-financiere',
          //   parentKey: 'octroi-evaluation',
          // },
          // {
          //   key: 'octroi-scoring',
          //   label: 'Scoring Clients',
          //   // url: '/octroi/evaluation/scoring',
          //   url: 'admin/octroi-credit/scoring-client',
          //   parentKey: 'octroi-evaluation',
          // },
        //],
      },
      {
        key: 'octroi-approbation',
        label: 'Approbation & Comité',
        collapsed: true,
        parentKey: 'octroi-credit',
        subMenu: [
          {
            key: 'octroi-comite',
            label: 'Comité de Crédit',
            // url: '/octroi/comite/decisions',
            url: 'admin/octroi-credit/comite-credit-decision',
            parentKey: 'octroi-approbation',
          },
          {
            key: 'octroi-conformite',
            label: 'Avis Conformité',
            // url: '/octroi/conformite/avis',
            url: 'admin/octroi-credit/avis-conformite-risque',
            parentKey: 'octroi-approbation',
          },
        ],
      },
      {
        key: 'octroi-garanties',
        label: 'Garanties & Sûretés',
        collapsed: true,
        parentKey: 'octroi-credit',
        subMenu: [
          {
            key: 'octroi-garanties-list',
            label: 'Liste Garanties',
            // url: '/octroi/garanties/list',
            url: 'admin/octroi-credit/garanties-pret',
            parentKey: 'octroi-garanties',
          },
          {
            key: 'octroi-garanties-evaluation',
            label: 'Évaluation Garanties',
            // url: '/octroi/garanties/evaluation',
            url: 'admin/octroi-credit/historique-valeur-garantie',
            parentKey: 'octroi-garanties',
          },
        ],
      },
    ],
  },

  // 4. MODULE OPÉRATIONS
  {
    key: 'operations',
    icon: 'iconoir-refresh-double',
    label: 'Opérations',
    collapsed: true,
    subMenu: [
      {
        key: 'operations-transactions',
        label: 'Journal des Transactions',
        url: '/admin/operations/journal',
        collapsed: true,
        parentKey: 'operations',

      },
      {
        key: 'operations-caisse',
        label: 'Gestion de Caisse',
        collapsed: true,
        parentKey: 'operations',
        subMenu: [
          {
            key: 'operations-caisse-guichets',
            label: 'Guichets & Caisses',
            url: '/admin/operations/caisse-guichet',
            parentKey: 'operations-caisse',
          },
          {
            key: 'operations-caisse-mouvements',
            label: 'Mouvements de Caisse',
            url: '/admin/operations/mouvement',
            parentKey: 'operations-caisse',
          },
          {
            key: 'operations-caisse-cloture',
            label: 'Clôture de Journée',
            url: '/admin/operations/rapport',
            parentKey: 'operations-caisse',
          },
        ],
      },
      {
        key: 'operations-virements',
        label: 'Virements & Transferts',
        url: '/admin/operations/virement-ordre',
        collapsed: true,
        parentKey: 'operations',

      },
      {
        key: 'operations-mobile-money',
        label: 'Mobile Money',
        collapsed: true,
        parentKey: 'operations',
        subMenu: [
          {
            key: 'operations-mm-flottant',
            label: 'Gestion du Flottant',
            url: '/admin/operations/gestion-flottant',
            parentKey: 'operations-mobile-money',
          },
          {
            key: 'operations-mm-reconciliation',
            label: 'Réconciliation',
            url: '/admin/operations/reconciliation',
            parentKey: 'operations-mobile-money',
          },
        ],
      },
    ],
  },

  // 5. MODULE RECOUVREMENT
  {
    key: 'recouvrement',
    icon: 'iconoir-alarm',
    label: 'Suivi & Recouvrement',
    collapsed: true,
    subMenu: [
      {
        key: 'recouvrement-portefeuille',
        label: 'Portefeuille',
        collapsed: true,
        parentKey: 'recouvrement',
        subMenu: [
          {
            key: 'recouvrement-suivi-credits',
            label: 'Suivi des Crédits',
            url: '/admin/suivi-recouvrement/listSuiviCredit',
            parentKey: 'recouvrement-portefeuille',
          },
          {
            key: 'recouvrement-echeances',
            label: 'Échéancier',
            url: '/admin/suivi-recouvrement/lististEcheancier',
            parentKey: 'recouvrement-portefeuille',
          },
        /*  {
            key: 'recouvrement-par',
            label: 'Analyse PAR',
            url: '/recouvrement/portefeuille/par',
            parentKey: 'recouvrement-portefeuille',
          },*/
        ],
      },
      {
        key: 'recouvrement-actions',
        label: 'Actions de Recouvrement',
        collapsed: true,
        parentKey: 'recouvrement',
        subMenu: [
          {
            key: 'recouvrement-actions-list',
            label: 'Historique Actions',
            url: '/admin/suivi-recouvrement/listaction',
            parentKey: 'recouvrement-actions',
          },
          {
            key: 'recouvrement-promesses',
            label: 'Promesses de Paiement',
            url: '/admin/suivi-recouvrement/listPromessePaiement',
            parentKey: 'recouvrement-actions',
          },
        ],
      },
      {
        key: 'recouvrement-restructuration',
        label: 'Restructuration',
        url: '/admin/suivi-recouvrement/listRestruturation',
        parentKey: 'recouvrement',
      },
      {
        key: 'recouvrement-provisionnement',
        label: 'Provisionnement',
        url: '/admin/suivi-recouvrement/listprovisionnement',
        parentKey: 'recouvrement',
      },
      {
        key: 'recouvrement-contentieux',
        label: 'Contentieux',
        collapsed: true,
        parentKey: 'recouvrement',
        subMenu: [
          {
            key: 'recouvrement-contentieux-dossiers',
            label: 'Dossiers Contentieux',
            url: '/admin/suivi-recouvrement/listdocier',
            parentKey: 'recouvrement-contentieux',
          },
          {
            key: 'recouvrement-contentieux-garanties',
            label: 'Réalisation Garanties',
            url: '/admin/suivi-recouvrement/realisation',
            parentKey: 'recouvrement-contentieux',
          },
        ],
      },
    ],
  },

  // 6. MODULE COMPTABILITÉ
  {
    key: 'comptabilite',
    icon: 'iconoir-calculator',
    label: 'Comptabilité & Finance',
    collapsed: true,
    subMenu: [
      {
        key: 'comptabilite-ecritures',
        label: 'Écritures Comptables',
        collapsed: true,
        parentKey: 'comptabilite',
        subMenu: [
          {
            key: 'comptabilite-ecritures-journal',
            label: 'Journal des Écritures',
            // url: '/comptabilite/ecritures/journal',
            url: 'admin/comptabilité-finance/plan-comptable',
            parentKey: 'comptabilite-ecritures',
          },
          {
            key: 'comptabilite-ecritures-saisie',
            label: 'Saisie Manuelle',
            // url: '/comptabilite/ecritures/saisie',
            url: 'admin/comptabilité-finance/schemas-ecritures-auto',
            parentKey: 'comptabilite-ecritures',
          },
          {
            key: 'comptabilite-lettrage',
            label: 'Lettrage',
            // url: '/comptabilite/ecritures/lettrage',
            url: 'admin/comptabilité-finance/ecriture-comptable',
            parentKey: 'comptabilite-ecritures',
          },
        ],
      },
      {
        key: 'comptabilite-immobilisations',
        label: 'Immobilisations',
        collapsed: true,
        parentKey: 'comptabilite',
        subMenu: [
          {
            key: 'comptabilite-immo-list',
            label: 'Fiches Immobilisations',
            // url: '/comptabilite/immobilisations/list',
            url: 'admin/comptabilité-finance/imobilisation',
            parentKey: 'comptabilite-immobilisations',
          },
          {
            key: 'comptabilite-immo-amortissement',
            label: 'Amortissements',
            // url: '/comptabilite/immobilisations/amortissements',
            url: 'admin/comptabilité-finance/amortissement',
            parentKey: 'comptabilite-immobilisations',
          },
        ],
      },
      {
        key: 'comptabilite-budget',
        label: 'Budget & Analytique',
        collapsed: true,
        parentKey: 'comptabilite',
        subMenu: [
          {
            key: 'comptabilite-budget-list',
            label: 'Budgets Annuels',
            // url: '/comptabilite/budget/list',
            url: 'admin/comptabilité-finance/budget',
            parentKey: 'comptabilite-budget',
          },
          {
            key: 'comptabilite-budget-ecarts',
            label: 'Analyse des Écarts',
            // url: '/comptabilite/budget/ecarts',
            url: 'admin/comptabilité-finance/analyseEcart',
            parentKey: 'comptabilite-budget',
          },
          // {
          //   key: 'comptabilite-centres-couts',
          //   label: 'Centres de Coûts',
          //   url: '/comptabilite/budget/centres-couts',
          //   parentKey: 'comptabilite-budget',
          // },
        ],
      },
      {
        key: 'comptabilite-fiscalite',
        label: 'Déclarations Fiscales',
        // url: '/comptabilite/fiscalite/declarations',
        url: 'admin/comptabilité-finance/declarationTaxe',
        parentKey: 'comptabilite',
      },
      {
        key: 'comptabilite-parametrage',
        label: 'Paramétrage',
        collapsed: true,
        parentKey: 'comptabilite',
        subMenu: [
          {
            key: 'comptabilite-plan-comptable',
            label: 'Plan Comptable',
            url: '/comptabilite/parametrage/plan-comptable',
            parentKey: 'comptabilite-parametrage',
          },
          {
            key: 'comptabilite-journaux',
            label: 'Journaux Comptables',
            url: '/comptabilite/parametrage/journaux',
            parentKey: 'comptabilite-parametrage',
          },
          {
            key: 'comptabilite-schemas',
            label: "Schémas d'Écritures",
            url: '/comptabilite/parametrage/schemas',
            parentKey: 'comptabilite-parametrage',
          },
        ],
      },
    ],
  },

  // 7. MODULE RESSOURCES HUMAINES
  {
    key: 'rh',
    icon: 'iconoir-group',
    label: 'Ressources Humaines',
    collapsed: true,
    subMenu: [
      {
        key: 'rh-personnel',
        label: 'Gestion du Personnel',
        collapsed: true,
        parentKey: 'rh',
        subMenu: [
          {
            key: 'rh-personnel-list',
            label: 'Liste des Employés',
            url: '/admin/ressources-humaines/personnel',
            parentKey: 'rh-personnel',
          },
          // {
          //   key: 'rh-personnel-create',
          //   label: 'Nouveau Employé',
          //   url: '/rh/personnel/create',
          //   parentKey: 'rh-personnel',
          // },
          {
            key: 'rh-postes',
            label: 'Postes & Fonctions',
            url: '/admin/ressources-humaines/postes-fonctions',
            parentKey: 'rh-personnel',
          },
        ],
      },
      {
        key: 'rh-conges',
        label: 'Congés & Absences',
        url: '/admin/ressources-humaines/conge-absence',
        parentKey: 'rh',
      },
      {
        key: 'rh-paie',
        label: 'Paie',
        collapsed: true,
        parentKey: 'rh',
        subMenu: [
          {
            key: 'rh-paie-bulletins',
            label: 'Bulletins de Paie',
            url: '/admin/ressources-humaines/bulletin',
            parentKey: 'rh-paie',
          },
          {
            key: 'rh-paie-composantes',
            label: 'Composantes de Paie',
            url: '/admin/ressources-humaines/composant-paie',
            parentKey: 'rh-paie',
          },
          {
            key: 'rh-paie-avances',
            label: 'Avances & Prêts',
        url: '/admin/ressources-humaines/avance-pret',
            parentKey: 'rh-paie',
          },
        ],
      },
      {
        key: 'rh-performance',
        label: 'Performance & Commissions',
        collapsed: true,
        parentKey: 'rh',
        subMenu: [
          {
            key: 'rh-objectifs',
            label: 'Objectifs',
            url: '/admin/ressources-humaines/objectif',
            parentKey: 'rh-performance',
          },
          {
            key: 'rh-commissions',
            label: 'Primes & Commissions',
            url: '/admin/ressources-humaines/prime-commission',
            parentKey: 'rh-performance',
          },
        ],
      },
      {
        key: 'rh-formation',
        label: 'Formation',
        collapsed: true,
        parentKey: 'rh',
        subMenu: [
          {
            key: 'rh-formation-suivi',
            label: 'Suivi des Formations',
            url: '/admin/ressources-humaines/formation',
            parentKey: 'rh-formation',
          },
          {
            key: 'rh-formation-catalogue',
            label: 'Catalogue de Formations',
            url: '/rh/formation/catalogue',
            parentKey: 'rh-formation',
          },
        ],
      },
    ],
  },

  // 8. MODULE CONFORMITÉ & RISQUES
  {
    key: 'conformite',
    icon: 'iconoir-shield-check',
    label: 'Conformité & Risques',
    collapsed: true,
    badge: {
      text: 'audit',
      variant: 'warning',
    },
    subMenu: [
      {
        key: 'conformite-lbcft',
        label: 'LBC/FT',
        collapsed: true,
        parentKey: 'conformite',
        subMenu: [
          {
            key: 'conformite-lbcft-alertes',
            label: 'Alertes LBC/FT',
            url: 'admin/conformite-risque/alerte-lbcf',
            parentKey: 'conformite-lbcft',
          },
          {
            key: 'conformite-lbcft-decisions',
            label: 'Décisions & DS',
            url: 'admin/conformite-risque/decision-lbcf',
            parentKey: 'conformite-lbcft',
          },
          {
            key: 'conformite-lbcft-sanctions',
            label: 'Clients Sanctionnés',
            url: 'admin/conformite-risque/client-sanctionnes',
            parentKey: 'conformite-lbcft',
          },
        ],
      },
      {
        key: 'conformite-prudentielle',
        label: 'Conformité Prudentielle',
        collapsed: true,
        parentKey: 'conformite',
        subMenu: [
          {
            key: 'conformite-ratios',
            label: 'Ratios Prudentiels',
            url: 'admin/conformite-risque/ratio',
            parentKey: 'conformite-prudentielle',
          },
          {
            key: 'conformite-violations',
            label: 'Violations de Règles',
            url: 'admin/conformite-risque/violation-regle',
            parentKey: 'conformite-prudentielle',
          },
        ],
      },
      {
        key: 'conformite-risques',
        label: 'Gestion des Risques',
        collapsed: true,
        parentKey: 'conformite',
        subMenu: [
          {
            key: 'conformite-risques-cartographie',
            label: 'Cartographie des Risques',
            url: 'admin/conformite-risque/cartographi',
            parentKey: 'conformite-risques',
          },
          {
            key: 'conformite-risques-incidents',
            label: 'Incidents Majeurs',
            url: 'admin/conformite-risque/incident-majeur',
            parentKey: 'conformite-risques',
          },
        ],
      },
      {
        key: 'conformite-bic',
        label: "Bureau d'Information Crédit",
        collapsed: true,
        parentKey: 'conformite',
        subMenu: [
          {
            key: 'conformite-bic-consentements',
            label: 'Consentements BIC',
            url: 'admin/conformite-risque/consentement',
            parentKey: 'conformite-bic',
          },
          {
            key: 'conformite-bic-alimentation',
            label: 'Alimentation BIC',
            url: 'admin/conformite-risque/alimentation',
            parentKey: 'conformite-bic',
          },
          {
            key: 'conformite-bic-interrogations',
            label: 'Interrogations BIC',
            url: 'admin/conformite-risque/interrogation',
            parentKey: 'conformite-bic',
          },
        ],
      },
      {
        key: 'conformite-politiques',
        label: 'Politiques & Procédures',
            url: 'admin/conformite-risque/politique',
        parentKey: 'conformite',
      },
    ],
  },

  // 9. MODULE AGENCES & DISTRIBUTION
  {
    key: 'agences',
    icon: 'iconoir-map-pin',
    label: 'Agences & Distribution',
    collapsed: true,
    subMenu: [
      {
        key: 'agences-reseau',
        label: "Réseau d'Agences",
        collapsed: true,
        parentKey: 'agences',
        subMenu: [
          {
            key: 'agences-list',
            label: 'Liste des Agences',
            url: '/admin/agence-distribution/agence',
            parentKey: 'agences-reseau',
          },
          {
            key: 'agences-points-service',
            label: 'Points de Service',
            url: '/admin/agence-distribution/point-service',
            parentKey: 'agences-reseau',
          },
          {
            key: 'agences-coffres',
            label: 'Gestion des Coffres',
            url: '/admin/agence-distribution/coffre',
            parentKey: 'agences-reseau',
          },
        ],
      },
      {
        key: 'agences-terrain',
        label: 'Agents Terrain',
        collapsed: true,
        parentKey: 'agences',
        subMenu: [
          {
            key: 'agences-terrain-list',
            label: 'Agents Terrain',
            url: '/admin/agence-distribution/agent-terrain',
            parentKey: 'agences-terrain',
          },
          {
            key: 'agences-terrain-tournees',
            label: 'Tournées Planifiées',
            url: '/admin/agence-distribution/tourne-planifie',
            parentKey: 'agences-terrain',
          },
          {
            key: 'agences-terrain-visites',
            label: 'Suivi des Visites',
            url: '/admin/agence-distribution/suivi-visite',
            parentKey: 'agences-terrain',
          },
        ],
      },
      {
        key: 'agences-institution',
        label: 'Paramètres Institution',
            url: '/admin/agence-distribution/structure',
        parentKey: 'agences',
      },
    ],
  },

  // 10. MODULE REPORTING & ANALYTICS
  {
    key: 'reporting',
    icon: 'iconoir-graph-up',
    label: 'Reporting & Analytics',
    collapsed: true,
    subMenu: [
      {
        key: 'reporting-portefeuille',
        label: 'Rapports Portefeuille',
        collapsed: true,
        parentKey: 'reporting',
        subMenu: [
          {
            key: 'reporting-qualite-portefeuille',
            label: 'Qualité du Portefeuille',
            url: '/reporting/portefeuille/qualite',
            parentKey: 'reporting-portefeuille',
          },
          {
            key: 'reporting-par',
            label: 'Portfolio at Risk (PAR)',
            url: '/reporting/portefeuille/par',
            parentKey: 'reporting-portefeuille',
          },
          {
            key: 'reporting-provisionnement',
            label: 'État des Provisions',
            url: '/reporting/portefeuille/provisions',
            parentKey: 'reporting-portefeuille',
          },
        ],
      },
      {
        key: 'reporting-financier',
        label: 'Rapports Financiers',
        collapsed: true,
        parentKey: 'reporting',
        subMenu: [
          {
            key: 'reporting-bilan',
            label: 'Bilan',
            url: '/reporting/financier/bilan',
            parentKey: 'reporting-financier',
          },
          {
            key: 'reporting-compte-resultat',
            label: 'Compte de Résultat',
            url: '/reporting/financier/compte-resultat',
            parentKey: 'reporting-financier',
          },
          {
            key: 'reporting-flux-tresorerie',
            label: 'Flux de Trésorerie',
            url: '/reporting/financier/flux-tresorerie',
            parentKey: 'reporting-financier',
          },
        ],
      },
      {
        key: 'reporting-reglementaire',
        label: 'Rapports Réglementaires',
        collapsed: true,
        parentKey: 'reporting',
        subMenu: [
          {
            key: 'reporting-ratios-prudentiels',
            label: 'Ratios Prudentiels',
            url: '/reporting/reglementaire/ratios',
            parentKey: 'reporting-reglementaire',
          },
          {
            key: 'reporting-declarations',
            label: 'Déclarations Périodiques',
            url: '/reporting/reglementaire/declarations',
            parentKey: 'reporting-reglementaire',
          },
        ],
      },
      {
        key: 'reporting-operationnel',
        label: 'Rapports Opérationnels',
        collapsed: true,
        parentKey: 'reporting',
        subMenu: [
          {
            key: 'reporting-transactions',
            label: 'Rapport Transactions',
            url: '/reporting/operationnel/transactions',
            parentKey: 'reporting-operationnel',
          },
          {
            key: 'reporting-caisses',
            label: 'État des Caisses',
            url: '/reporting/operationnel/caisses',
            parentKey: 'reporting-operationnel',
          },
          {
            key: 'reporting-agences',
            label: 'Performance Agences',
            url: '/reporting/operationnel/agences',
            parentKey: 'reporting-operationnel',
          },
        ],
      },
      {
        key: 'reporting-tableaux-bord',
        label: 'Tableaux de Bord',
        url: '/reporting/tableaux-bord',
        parentKey: 'reporting',
      },
    ],
  },
  //
  //
  //
  //
  // {
  //   key: 'main',
  //   label: 'Main Menu',
  //   isTitle: true,
  // },
  // {
  //   key: 'dashboards',
  //   icon: 'iconoir-home-simple',
  //   label: 'Dashboards',
  //   collapsed: false,
  //   subMenu: [
  //     {
  //       key: 'dashboard-analytics',
  //       label: 'Analytics',
  //       url: '/dashboard/analytics',
  //       parentKey: 'dashboards',
  //     },
  //     {
  //       key: 'dashboard-ecommerce',
  //       label: 'Ecommerce',
  //       url: '/dashboard/ecommerce',
  //       parentKey: 'dashboards',
  //     },
  //   ],
  // },
  // {
  //   key: 'apps',
  //   icon: 'iconoir-view-grid',
  //   collapsed: true,
  //   label: 'Applications',
  //   subMenu: [
  //     {
  //       key: 'apps-analytics',
  //       label: 'Analytics',
  //       collapsed: true,
  //       parentKey: 'apps',
  //       subMenu: [
  //         {
  //           key: 'apps-analytics-customers',
  //           label: 'Customers',
  //           url: '/apps/analytics/customers',
  //           parentKey: 'apps-analytics',
  //         },
  //         {
  //           key: 'apps-analytics-reports',
  //           label: 'Reports',
  //           url: '/apps/analytics/reports',
  //           parentKey: 'apps-analytics',
  //         },
  //       ],
  //     },
  //     {
  //       key: 'apps-projects',
  //       label: 'Projects',
  //       collapsed: true,
  //       parentKey: 'apps',
  //       subMenu: [
  //         {
  //           key: 'apps-projects-clients',
  //           label: 'Clients',
  //           collapsed: true,
  //           url: '/apps/projects/clients',
  //           parentKey: 'apps-projects',
  //         },
  //         {
  //           key: 'apps-projects-team',
  //           label: 'Team',
  //           url: '/apps/projects/team',
  //           parentKey: 'apps-projects',
  //         },
  //         {
  //           key: 'apps-projects-project',
  //           label: 'Project',
  //           url: '/apps/projects/project',
  //           parentKey: 'apps-projects',
  //         },
  //         {
  //           key: 'apps-projects-task',
  //           label: 'Task',
  //           url: '/apps/projects/task',
  //           parentKey: 'apps-projects',
  //         },
  //         {
  //           key: 'apps-projects-kanban',
  //           label: 'Kanban Board',
  //           url: '/apps/projects/kanban',
  //           parentKey: 'apps-projects',
  //         },
  //         {
  //           key: 'apps-projects-users',
  //           label: 'Users',
  //           url: '/apps/projects/users',
  //           parentKey: 'apps-projects',
  //         },
  //         {
  //           key: 'apps-projects-create',
  //           label: 'Project Create',
  //           url: '/apps/projects/create',
  //           parentKey: 'apps-projects',
  //         },
  //       ],
  //     },
  //     {
  //       key: 'apps-ecommerce',
  //       label: 'Ecommerce',
  //       parentKey: 'apps',
  //       collapsed: true,
  //       subMenu: [
  //         {
  //           key: 'apps-ecommerce-products',
  //           label: 'Products',
  //           url: '/apps/ecommerce/products',
  //           parentKey: 'apps-ecommerce',
  //         },
  //         {
  //           key: 'apps-ecommerce-customers',
  //           label: 'Customers',
  //           url: '/apps/ecommerce/customers',
  //           parentKey: 'apps-ecommerce',
  //         },
  //         {
  //           key: 'apps-ecommerce-customers-details',
  //           label: 'Customer Details',
  //           url: '/apps/ecommerce/customers/101',
  //           parentKey: 'apps-ecommerce',
  //         },
  //         {
  //           key: 'apps-ecommerce-orders',
  //           label: 'Orders',
  //           url: '/apps/ecommerce/orders',
  //           parentKey: 'apps-ecommerce',
  //         },
  //         {
  //           key: 'apps-ecommerce-orders-details',
  //           label: 'Order Details',
  //           url: '/apps/ecommerce/orders/3001',
  //           parentKey: 'apps-ecommerce',
  //         },
  //         {
  //           key: 'apps-ecommerce-refunds',
  //           label: 'Refunds',
  //           url: '/apps/ecommerce/refunds',
  //           parentKey: 'apps-ecommerce',
  //         },
  //       ],
  //     },
  //     {
  //       key: 'apps-chat',
  //       label: 'Chat',
  //       parentKey: 'apps',
  //       url: '/apps/chat',
  //     },
  //     {
  //       key: 'apps-contact-list',
  //       label: 'Contact List',
  //       parentKey: 'apps',
  //       url: '/apps/contacts',
  //     },
  //     {
  //       key: 'apps-calendar',
  //       label: 'Calendar',
  //       parentKey: 'apps',
  //       url: '/apps/calendar',
  //     },
  //     {
  //       key: 'apps-invoice',
  //       label: 'Invoice',
  //       parentKey: 'apps',
  //       url: '/apps/invoice',
  //     },
  //   ],
  // },
  // {
  //   key: 'components',
  //   label: 'COMPONENTS',
  //   isTitle: true,
  // },
  // {
  //   key: 'base-ui',
  //   icon: 'iconoir-compact-disc',
  //   label: 'UI Elements',
  //   collapsed: true,
  //   subMenu: [
  //     {
  //       key: 'base-ui-alerts',
  //       label: 'Alerts',
  //       url: '/ui/alerts',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-avatars',
  //       label: 'Avatar',
  //       url: '/ui/avatars',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-buttons',
  //       label: 'Buttons',
  //       url: '/ui/buttons',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-badges',
  //       label: 'Badges',
  //       url: '/ui/badges',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-cards',
  //       label: 'Cards',
  //       url: '/ui/cards',
  //       parentKey: 'base-ui',
  //     },

  //     {
  //       key: 'base-ui-carousel',
  //       label: 'Carousels',
  //       url: '/ui/carousel',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-dropdowns',
  //       label: 'Dropdowns',
  //       url: '/ui/dropdowns',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-grids',
  //       label: 'Grids',
  //       url: '/ui/grids',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-images',
  //       label: 'Images',
  //       url: '/ui/images',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-list',
  //       label: 'List',
  //       url: '/ui/list',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-modals',
  //       label: 'Modals',
  //       url: '/ui/modals',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-navs',
  //       label: 'Navs',
  //       url: '/ui/navs',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-navbar',
  //       label: 'Navbar',
  //       url: '/ui/navbar',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-pagination',
  //       label: 'Paginations',
  //       url: '/ui/paginations',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-popover-tooltip',
  //       label: 'Popover & Tooltips',
  //       url: '/ui/popovers-tooltips',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-progress',
  //       label: 'Progress',
  //       url: '/ui/progress',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-spinners',
  //       label: 'Spinners',
  //       url: '/ui/spinners',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-tabs-accordion',
  //       label: 'Tabs & Accordions',
  //       url: '/ui/tabs-accordion',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-typography',
  //       label: 'Typography',
  //       url: '/ui/typography',
  //       parentKey: 'base-ui',
  //     },
  //     {
  //       key: 'base-ui-videos',
  //       label: 'Videos',
  //       url: '/ui/videos',
  //       parentKey: 'base-ui',
  //     },
  //   ],
  // },
  // {
  //   key: 'advanced-ui',
  //   icon: 'iconoir-peace-hand',
  //   collapsed: true,
  //   badge: {
  //     text: 'new',
  //     variant: 'info',
  //   },
  //   label: 'Advanced UI',
  //   subMenu: [
  //     {
  //       key: 'advanced-ui-animation',
  //       label: 'Animation',
  //       url: '/advanced/animation',
  //       parentKey: 'advanced-ui',
  //     },
  //     {
  //       key: 'advanced-ui-clipboard',
  //       label: 'Clip Board',
  //       url: '/advanced/clipboard',
  //       parentKey: 'advanced-ui',
  //     },
  //     {
  //       key: 'advanced-ui-dragula',
  //       label: 'Dragula',
  //       url: '/advanced/dragula',
  //       parentKey: 'advanced-ui',
  //     },
  //     {
  //       key: 'advanced-ui-file-manager',
  //       label: 'File Manager',
  //       url: '/advanced/file-manager',
  //       parentKey: 'advanced-ui',
  //     },
  //     {
  //       key: 'advanced-ui-highlight',
  //       label: 'Highlight',
  //       url: '/advanced/highlight',
  //       parentKey: 'advanced-ui',
  //     },
  //     {
  //       key: 'advanced-ui-range-slider',
  //       label: 'Range Slider',
  //       url: '/advanced/range-slider',
  //       parentKey: 'advanced-ui',
  //     },
  //     {
  //       key: 'advanced-ui-ratings',
  //       label: 'Ratings',
  //       url: '/advanced/ratings',
  //       parentKey: 'advanced-ui',
  //     },
  //     {
  //       key: 'advanced-ui-ribbons',
  //       label: 'Ribbons',
  //       url: '/advanced/ribbons',
  //       parentKey: 'advanced-ui',
  //     },
  //     {
  //       key: 'advanced-ui-sweet-alert',
  //       label: 'Sweet Alerts',
  //       url: '/advanced/sweetalerts',
  //       parentKey: 'advanced-ui',
  //     },
  //     {
  //       key: 'advanced-ui-toast',
  //       label: 'Toasts',
  //       url: '/advanced/toasts',
  //       parentKey: 'advanced-ui',
  //     },
  //   ],
  // },
  // {
  //   key: 'forms',
  //   icon: 'iconoir-journal-page',
  //   label: 'Forms',
  //   collapsed: true,
  //   subMenu: [
  //     {
  //       key: 'forms-basic-elements',
  //       label: 'Basic Elements',
  //       url: '/forms/basic',
  //       parentKey: 'forms',
  //     },
  //     {
  //       key: 'forms-advance',
  //       label: 'Advance Elements',
  //       url: '/forms/advance',
  //       parentKey: 'forms',
  //     },
  //     {
  //       key: 'forms-validation',
  //       label: 'Validation',
  //       url: '/forms/validation',
  //       parentKey: 'forms',
  //     },
  //     {
  //       key: 'forms-wizard',
  //       label: 'Wizard',
  //       url: '/forms/wizard',
  //       parentKey: 'forms',
  //     },
  //     {
  //       key: 'forms-editors',
  //       label: 'Editors',
  //       url: '/forms/editors',
  //       parentKey: 'forms',
  //     },
  //     {
  //       key: 'forms-file-uploads',
  //       label: 'File Upload',
  //       url: '/forms/file-uploads',
  //       parentKey: 'forms',
  //     },
  //     {
  //       key: 'forms-image-crop',
  //       label: 'Image Crop',
  //       url: '/forms/image-crop',
  //       parentKey: 'forms',
  //     },
  //   ],
  // },
  // {
  //   key: 'charts',
  //   label: 'Charts',
  //   collapsed: true,
  //   icon: 'iconoir-candlestick-chart',
  //   subMenu: [
  //     {
  //       key: 'charts-apex',
  //       label: 'Apex',
  //       url: '/charts/apex',
  //       parentKey: 'charts',
  //     },
  //     {
  //       key: 'charts-justgage',
  //       label: 'JustGage',
  //       url: '/charts/justgage',
  //       parentKey: 'charts',
  //     },
  //     {
  //       key: 'charts-chartjs',
  //       label: 'Chartjs',
  //       url: '/charts/chartjs',
  //       parentKey: 'charts',
  //     },
  //     {
  //       key: 'charts-toast',
  //       label: 'Toast',
  //       url: '/charts/toast',
  //       parentKey: 'charts',
  //     },
  //   ],
  // },
  // {
  //   key: 'tables',
  //   icon: 'iconoir-table-rows ',
  //   label: 'Tables',
  //   collapsed: true,
  //   subMenu: [
  //     {
  //       key: 'tables-basic',
  //       label: 'Basic',
  //       url: '/tables/basic',
  //       parentKey: 'tables',
  //     },
  //     {
  //       key: 'tables-data-tables',
  //       label: 'Datatables',
  //       url: '/tables/data-tables',
  //       parentKey: 'tables',
  //     },
  //   ],
  // },
  // {
  //   key: 'icons',
  //   icon: 'iconoir-trophy',
  //   label: 'Icons',
  //   collapsed: true,
  //   subMenu: [
  //     {
  //       key: 'icons-font-awesome',
  //       label: 'Font Awesome',
  //       url: '/icons/fa',
  //       parentKey: 'icons',
  //     },
  //     {
  //       key: 'icons-line-awesome',
  //       label: 'Line Awesome',
  //       url: '/icons/la',
  //       parentKey: 'icons',
  //     },
  //     {
  //       key: 'icons-icofont',
  //       label: 'Icofont',
  //       url: '/icons/icofont',
  //       parentKey: 'icons',
  //     },
  //     {
  //       key: 'icons-iconoir',
  //       label: 'Iconoir',
  //       url: '/icons/iconoir',
  //       parentKey: 'icons',
  //     },
  //   ],
  // },
  // {
  //   key: 'maps',
  //   collapsed: true,
  //   icon: 'iconoir-navigator-alt',
  //   label: 'Maps',
  //   subMenu: [
  //     {
  //       key: 'maps-google',
  //       label: 'Google Maps',
  //       url: '/maps/google',
  //       parentKey: 'maps',
  //     },
  //     {
  //       key: 'maps-leaflet',
  //       label: 'Leaflet Maps',
  //       url: '/maps/leaflet',
  //       parentKey: 'maps',
  //     },
  //     {
  //       key: 'maps-vector',
  //       label: 'Vector Maps',
  //       url: '/maps/vector',
  //       parentKey: 'maps',
  //     },
  //   ],
  // },
  // {
  //   key: 'email-templates',
  //   collapsed: true,
  //   label: 'Email Templates',
  //   icon: 'iconoir-send-mail',
  //   subMenu: [
  //     {
  //       key: 'email-templates-basic',
  //       label: 'Basic Action Email',
  //       url: '/email-templates/basic',
  //       parentKey: 'email-templates',
  //     },
  //     {
  //       key: 'email-templates-alert',
  //       label: 'Alert Email',
  //       url: '/email-templates/alert',
  //       parentKey: 'email-templates',
  //     },
  //     {
  //       key: 'email-templates-billing',
  //       label: 'Billing Email',
  //       url: '/email-templates/billing',
  //       parentKey: 'email-templates',
  //     },
  //   ],
  // },
  // {
  //   key: 'crafted',
  //   label: 'CRAFTED',
  //   isTitle: true,
  // },
  // {
  //   key: 'pages',
  //   label: 'Pages',
  //   collapsed: true,
  //   isTitle: false,
  //   icon: 'iconoir-page-star',
  //   subMenu: [
  //     {
  //       key: 'page-profile',
  //       label: 'Profile',
  //       url: '/pages/profile',
  //       parentKey: 'pages',
  //     },
  //     {
  //       key: 'page-notifications',
  //       label: 'Notifications',
  //       url: '/pages/notifications',
  //       parentKey: 'pages',
  //     },
  //     {
  //       key: 'page-timeline',
  //       label: 'Timeline',
  //       url: '/pages/timeline',
  //       parentKey: 'pages',
  //     },
  //     {
  //       key: 'page-tree-view',
  //       label: 'Treeview',
  //       url: '/pages/treeview',
  //       parentKey: 'pages',
  //     },
  //     {
  //       key: 'page-starter',
  //       label: 'Starter Page',
  //       url: '/pages/starter',
  //       parentKey: 'pages',
  //     },
  //     {
  //       key: 'page-pricing',
  //       label: 'Pricing',
  //       url: '/pages/pricing',
  //       parentKey: 'pages',
  //     },
  //     {
  //       key: 'page-blogs',
  //       label: 'Blogs',
  //       url: '/pages/blogs',
  //       parentKey: 'pages',
  //     },
  //     {
  //       key: 'page-faqs',
  //       label: 'FAQs',
  //       url: '/pages/faqs',
  //       parentKey: 'pages',
  //     },
  //     {
  //       key: 'page-gallery',
  //       label: 'Gallery',
  //       url: '/pages/gallery',
  //       parentKey: 'pages',
  //     },
  //   ],
  // },
  // {
  //   key: 'page-authentication',
  //   label: 'Authentication',
  //   isTitle: false,
  //   collapsed: true,
  //   icon: 'iconoir-fingerprint-lock-circle',
  //   subMenu: [
  //     {
  //       key: 'log-in',
  //       label: 'Log in',
  //       url: '/auth/log-in',
  //       parentKey: 'page-authentication',
  //     },
  //     {
  //       key: 'register',
  //       label: 'Register',
  //       url: '/auth/register',
  //       parentKey: 'page-authentication',
  //     },
  //     {
  //       key: 'reset-pass',
  //       label: 'Re-Password',
  //       url: '/auth/reset-pass',
  //       parentKey: 'page-authentication',
  //     },
  //     {
  //       key: 'lock-screen',
  //       label: 'Lock Screen',
  //       url: '/auth/lock-screen',
  //       parentKey: 'page-authentication',
  //     },
  //     {
  //       key: 'maintenance',
  //       label: 'Maintenance',
  //       url: '/maintenance',
  //       target: '_blank',
  //       parentKey: 'page-authentication',
  //     },
  //     {
  //       key: 'error-404',
  //       label: 'Error 404',
  //       url: '/not-found',
  //       parentKey: 'page-authentication',
  //     },
  //     {
  //       key: 'error-500',
  //       label: 'Error 500',
  //       url: '/error-500',
  //       parentKey: 'page-authentication',
  //     },
  //   ],
  // },

// ===========================
  // ADMINISTRATION
  // ===========================
  {
    key: 'administration-title',
    label: 'ADMINISTRATION',
    isTitle: true,
  },
  {
    key: 'admin-documents',
    icon: 'iconoir-page', // Ou 'iconoir-reports'
    label: 'Documents',
    url: '/admin/administration/documents',
    collapsed: true,
  },
  {
    key: 'admin-utilisateurs',
    icon: 'iconoir-group',
    label: 'Utilisateurs',
    url: '/admin/administration/utilisateurs',
    collapsed: true,
  },
  {
    key: 'admin-agents',
    icon: 'iconoir-user-badge-check',
    label: 'Agents',
    url: '/admin/administration/agents',
    collapsed: true,
  },
  {
    key: 'admin-organigramme',
    icon: 'iconoir-network-right',
    label: 'Organigramme',
    url: '/admin/administration/organigramme',
    collapsed: true,
  },
  {
    key: 'admin-profils',
    icon: 'iconoir-lock',
    label: 'Profils & Permissions',
    url: '/admin/administration/profils-permissions',
    collapsed: true,
  },

  // ===========================
  // PARAMÈTRES & SYSTÈME
  // ===========================
  {
    key: 'parametres-title',
    label: 'PARAMÈTRES & SYSTÈME',
    isTitle: true,
  },
  {
    key: 'param-referentiels',
    icon: 'iconoir-database',
    label: 'Référentiels',
    url: '/admin/parametres/referentiels',
    collapsed: true,
  },
  {
    key: 'param-alertes',
    icon: 'iconoir-bell',
    label: 'Alertes',
    url: '/admin/parametres/alertes',
    collapsed: true,
  },
  {
    key: 'param-journal',
    icon: 'iconoir-journal-page',
    label: 'Journal (Logs)',
    url: '/admin/parametres/journal',
    collapsed: true,
  },
]
