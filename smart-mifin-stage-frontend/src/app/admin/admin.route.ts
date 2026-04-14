import { Route } from '@angular/router'

export const ADMIN_ROUTES: Route[] = [
  {
    path: 'gestion-clients',
    loadChildren: () =>
      import('./gestion-clients/gestion-clients.route').then(
        (m) => m.GESTION_CLIENTS_ROUTES
      ),
  },
  {
    path: 'produit-financiers',
    loadChildren: () =>
      import('./produit-financiers/produit-financiers.route').then(
        (m) => m.PRODUITS_FINANCIERS_ROUTES
      ),
  },
  {
    path: 'operations',
    loadChildren: () =>
      import('./operations/operation.route').then((m) => m.OPERATIONS_ROUTES),
  },
  {
    path: 'octroi-credit',
    loadChildren: () =>
      import('./octroi-crédit/octroi-credit.route').then(
        (m) => m.DEMANDE_CREDIT_ROUTES
      ),
  },
  {
    path: 'comptabilité-finance',
    loadChildren: () =>
      import('./comptabilité-finance/comptabilité-finance.route').then(
        (m) => m.COMPTABILITE_FINANCE_ROUTES
      ),
  },
  {
    path: 'ressources-humaines',
    loadChildren: () =>
      import('./ressources-humaines/ressources-humaines.route').then(
        (m) => m.RESSOURCES_HUMAINES_ROUTES
      ),
  },
  {
    path: 'agence-distribution',
    loadChildren: () =>
      import('./agence-distribution/agence-distribution.route').then(
        (m) => m.AGENCES_DISTRIBUTION_ROUTES
      ),
  },
  {
    path: 'conformite-risque',
    loadChildren: () =>
      import('./conformite-risque/conformite-risque.route').then(
        (m) => m.CONFORMITE_RISQUE_ROUTES
      ),
  },
  {
    path: 'suivi-recouvrement',
    loadChildren: () =>
      import('./suivi-recouvrement/suivi-recouvrement.route').then(
        (m) => m.SUIVIS_RECOUVREMENT_ROUTES
      ),
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./dashboard/dashboard.route').then((m) => m.DASHBOARD_ROUTES),
  },
  {
    path: 'administration',
    loadChildren: () =>
      import('./administration/administration.route').then((m) => m.ADMINISTRATION_ROUTES),
  },
  {
    path: 'parametres',
    loadChildren: () =>
      import('./parametres/parametres.route').then((m) => m.PARAMETRES_ROUTES),
  },
]
