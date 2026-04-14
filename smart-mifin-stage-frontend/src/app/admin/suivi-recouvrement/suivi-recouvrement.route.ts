import { Route } from '@angular/router'
import {
  ListEcheancierComponent
} from "@/app/admin/suivi-recouvrement/echeancier/list-echeancier/list-echeancier.component";
import {
  ListSuiviCreditComponent
} from "@/app/admin/suivi-recouvrement/suiviCredit/list-suivi-credit/list-suivi-credit.component";
import {
  ListActionRecouvrementComponent
} from "@/app/admin/suivi-recouvrement/action-recouvrement/list-action-recouvrement/list-action-recouvrement.component";
import {
  ListRestructurationComponent
} from "@/app/admin/suivi-recouvrement/restructuration/list-restructuration/list-restructuration.component";
import {
  ListDocierContencieuxComponent
} from "@/app/admin/suivi-recouvrement/docier-contencieu/list-docier-contencieux/list-docier-contencieux.component";
import {
  ListRealisationGarantieComponent
} from "@/app/admin/suivi-recouvrement/realisationGarantie/list-realisation-garantie/list-realisation-garantie.component";
import {
  ListProvisionnementComponent
} from "@/app/admin/suivi-recouvrement/provisionnement/list-provisionnement/list-provisionnement.component";
import {
  ListPromessePaiementComponent
} from "@/app/admin/suivi-recouvrement/promessePaiement/list-promesse-paiement/list-promesse-paiement.component";

export const SUIVIS_RECOUVREMENT_ROUTES: Route[] = [
  {
    path: 'lististEcheancier',
    component: ListEcheancierComponent,
    data: { title: 'lististEcheancier' },
  },

  {
    path: 'listSuiviCredit',
    component: ListSuiviCreditComponent,
    data: { title: 'listSuiviCredit' },
  },
  {
    path: 'listaction',
    component: ListActionRecouvrementComponent,
    data: { title: 'listaction' },
  },
  {
    path: 'listRestruturation',
    component: ListRestructurationComponent,
    data: { title: 'listRestruturation' },
  },

  {
    path: 'listdocier',
    component: ListDocierContencieuxComponent,
    data: { title: 'listdocier' },
  },
  {
    path: 'realisation',
    component: ListRealisationGarantieComponent,
    data: { title: 'realisation' },
  },

  {
    path: 'listprovisionnement',
    component: ListProvisionnementComponent,
    data: { title: 'listprovisionnement' },
  },
  {
    path: 'listPromessePaiement',
    component: ListPromessePaiementComponent,
    data: { title: 'listPromessePaiement' },
  },
]
