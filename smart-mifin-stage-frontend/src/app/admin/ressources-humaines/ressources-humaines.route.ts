import { ListSuiviFormationComponent } from './formation/list-suivi-formation/list-suivi-formation.component';
import { Route } from '@angular/router'
import { ListCongesAbsencesComponent } from './conges-absences/list-conges-absences/list-conges-absences.component'
import { ListPostesFonctionsComponent } from './gestion-personnel/poste-fonction/list-postes-fonctions/list-postes-fonctions.component'
import { ListPrimeCommissionCalculComponent } from './performation-commission/prime-commission/list-prime-commission/list-prime-commission.component'
import { ListAvancePretPersonnelComponent } from './paie/avance-pret/list-avance-pret-personnel/list-avance-pret-personnel.component'
import { ListComposantesPaieComponent } from './paie/paie/composant-paie/list-composantes-paie/list-composantes-paie.component'
import { ListObjectifsAgentComponent } from './performation-commission/objectif/list-objectifs-agent/list-objectifs-agent.component'
import { ListFichePaieComponent } from './paie/bulletins/list-fiche-paie/list-fiche-paie.component'
import { ListPersonnelComponent } from './gestion-personnel/personnel/list-personnel/list-personnel.component'

export const RESSOURCES_HUMAINES_ROUTES: Route[] = [
  {
    path: 'conge-absence',
    component: ListCongesAbsencesComponent,
    data: { title: 'conge-absence' },
  },
   {
    path: 'formation',
    component: ListSuiviFormationComponent,
    data: { title: 'formation' },
  },
   {
    path: 'postes-fonctions',
    component: ListPostesFonctionsComponent,
    data: { title: 'postes-fonctions' },
  },
  {
    path: 'prime-commission',
    component: ListPrimeCommissionCalculComponent,
    data: { title: 'prime-commission' },
  },
  {
    path: 'avance-pret',
    component: ListAvancePretPersonnelComponent,
    data: { title: 'avance-pret' },
  },
  {
    path: 'composant-paie',
    component: ListComposantesPaieComponent,
    data: { title: 'composant-paie' },
  },
  {
    path: 'bulletin',
    component: ListFichePaieComponent,
    data: { title: 'bulletin' },
  },
   {
    path: 'personnel',
    component: ListPersonnelComponent,
    data: { title: 'personnel' },
  },
   {
    path: 'objectif',
    component: ListObjectifsAgentComponent,
    data: { title: 'objectif' },
  },

]
