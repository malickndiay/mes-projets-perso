import { Route } from '@angular/router'
import { ListPointServiceComponent } from './reseau-agence/reseau-agence/point/list-point-service/list-point-service.component'
import { ListCoffreAgenceComponent } from './reseau-agence/reseau-agence/gestion/list-coffre-agence/list-coffre-agence.component'
import { ListAgenceComponent } from './reseau-agence/agence/list-agence/list-agence.component'
import { ListAgentTerrainReseauComponent } from './agent-terrain/agent-terrain/list-agent-terrain-reseau/list-agent-terrain-reseau.component'
import { ListTourneePlanificationComponent } from './agent-terrain/tourne-planifie/list-tournee-planification/list-tournee-planification.component'
import { ListStructureInstitutionnelleComponent } from './parametre/list-structure-institutionnelle/list-structure-institutionnelle.component'

export const AGENCES_DISTRIBUTION_ROUTES: Route[] = [
  {
    path: 'point-service',
    component: ListPointServiceComponent,
    data: { title: 'point-service' },
  },
   {
    path: 'coffre',
    component: ListCoffreAgenceComponent,
    data: { title: 'coffre' },
  },
  {
    path: 'agence',
    component: ListAgenceComponent,
    data: { title: 'agence' },
  },
  {
    path: 'agent-terrain',
    component: ListAgentTerrainReseauComponent,
    data: { title: 'agent-terrain' },
  },
 
   {
    path: 'tourne-planifie',
    component: ListTourneePlanificationComponent,
    data: { title: 'tourne-planifie' },
  },
  {
    path: 'suivi-visite',
    component: ListTourneePlanificationComponent,
    data: { title: 'suivi-visite' },
  },
  {
    path: 'structure',
    component: ListStructureInstitutionnelleComponent,
    data: { title: 'structure' },
  },

]
