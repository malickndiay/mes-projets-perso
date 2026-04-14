import { Route } from '@angular/router'
import { ListReferentielsComponent } from './referentiels/list-referentiels.component'
import { ListAlertesComponent } from './alertes/list-alertes.component'
import { ListJournalsComponent } from './journals/list-journals.component'

export const PARAMETRES_ROUTES: Route[] = [
  {
    path: 'referentiels',
    component: ListReferentielsComponent,
    data: { title: 'Référentiels' },
  },
  {
    path: 'alertes',
    component: ListAlertesComponent,
    data: { title: 'Alertes' },
  },
  {
    path: 'journal',
    component: ListJournalsComponent,
    data: { title: 'Journal des activités' },
  },
]
