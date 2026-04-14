import { Route } from '@angular/router'
import { ListAgentsComponent } from './agents/list-agents.component'
import { ListUtilisateursComponent } from './utilisateurs/list-utilisateurs.component'
import { OrganigrammeComponent } from './organigramme/organigramme.component'
import { ProfilsPermissionsComponent } from './profils-permissions/profils-permissions.component'
import { ListDocumentsComponent } from './documents/list-documents.component'

export const ADMINISTRATION_ROUTES: Route[] = [
  {
    path: 'agents',
    component: ListAgentsComponent,
    data: { title: 'Agents' },
  },
  {
    path: 'utilisateurs',
    component: ListUtilisateursComponent,
    data: { title: 'Utilisateurs' },
  },
  {
    path: 'organigramme',
    component: OrganigrammeComponent,
    data: { title: 'Organigramme' },
  },
  {
    path: 'profils-permissions',
    component: ProfilsPermissionsComponent,
    data: { title: 'Profils & Permissions' },
  },
  {
    path: 'documents',
    component: ListDocumentsComponent,
    data: { title: 'Documents' },
  },
]
