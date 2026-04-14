import { Route } from '@angular/router'
import { ListTransactionMouvementComponent } from './transaction/journal/list-transaction-mouvement/list-transaction-mouvement.component'
import { ListCaisseGuichetComponent } from './caisse/list-caisse-guichet/list-caisse-guichet.component'
import { ListVirementOrdreComponent } from './virement/list-virement-ordre/list-virement-ordre.component'
import { ListGestionFlottantMmComponent } from './mobile-money/list-gestion-flottant-mm/list-gestion-flottant-mm.component'
import { ListReconciliationMmComponent } from './mobile-money/reconciliation/list-reconciliation-mm/list-reconciliation-mm.component'
import { ListMouvementCaisseJourneeComponent } from './caisse/movement-caisse/list-mouvement-caisse-journee/list-mouvement-caisse-journee.component'
import { ListRapportFinJourneeComponent } from './caisse/cloture/list-rapport-fin-journee/list-rapport-fin-journee.component'

export const OPERATIONS_ROUTES: Route[] = [
  {
    path: 'journal',
    component: ListTransactionMouvementComponent,
    data: { title: 'journal' },
  },
  {
    path: 'caisse-guichet',
    component: ListCaisseGuichetComponent,
    data: { title: 'caisse-guichet' },
  },
  {
    path: 'virement-ordre',
    component: ListVirementOrdreComponent,
    data: { title: 'virement-ordre' },
  },

  {
    path: 'gestion-flottant',
    component: ListGestionFlottantMmComponent,
    data: { title: 'gestion-flottant' },
  },
  {
    path: 'reconciliation',
    component: ListReconciliationMmComponent,
    data: { title: 'reconciliation' },
  },
   {
    path: 'mouvement',
    component: ListMouvementCaisseJourneeComponent,
    data: { title: 'mouvement' },
  },

  {
    path: 'rapport',
    component: ListRapportFinJourneeComponent,
    data: { title: 'rapport' },
  },
]
