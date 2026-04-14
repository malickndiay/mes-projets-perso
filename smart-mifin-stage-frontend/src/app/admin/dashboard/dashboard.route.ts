import { Route } from '@angular/router'
import { TableauBordComponent } from '@/app/admin/dashboard/tableau-bord/tableau-bord.component'
import { RapportComponent } from '@/app/admin/dashboard/rapport/rapport.component'

export const DASHBOARD_ROUTES: Route[] = [

  {
    path: 'tableau-de-bord',
    component: TableauBordComponent,
    data: { title: 'Tableau de bord' },
  },
  {
    path: 'rapports',
    component: RapportComponent,
    data: { title: 'Rapports' },
  }
]
