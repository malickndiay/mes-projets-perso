import { Route } from '@angular/router'
import { ListClientComponent } from '@/app/admin/gestion-clients/clients/list-client/list-client.component'
import {
  ListSegmentClientComponent
} from "@/app/admin/gestion-clients/segmentClient/list-segment-client/list-segment-client.component";
import {
  ListGroupesolidariteComponent
} from "@/app/admin/gestion-clients/grouppesolidarite/list-groupesolidarite/list-groupesolidarite.component";
import {
  ListMembreGroupeComponent
} from "@/app/admin/gestion-clients/membreGroupe/list-membre-groupe/list-membre-groupe.component";
import {
  ListProfilRisqueKycComponent
} from "@/app/admin/gestion-clients/profilRisqueKyc/list-profil-risque-kyc/list-profil-risque-kyc.component";
import {
  ListSanctionsFiltrageComponent
} from "@/app/admin/gestion-clients/sanctionsFiltrage/list-sanctions-filtrage/list-sanctions-filtrage.component";
import {
  ListConsentementClientComponent
} from "@/app/admin/gestion-clients/consentementClient/list-consentement-client/list-consentement-client.component";
import {
  ListReclamationClientComponent
} from "@/app/admin/gestion-clients/reclamationClient/list-reclamation-client/list-reclamation-client.component";
import {
  ListHistoriqueCommunicationComponent
} from "@/app/admin/gestion-clients/historiqueCommunication/list-historique-communication/list-historique-communication.component";

export const GESTION_CLIENTS_ROUTES: Route[] = [
  {
    path: 'clients',
    component: ListClientComponent,
    data: { title: 'Clients' },
  },
  {
    path: 'listSegmentClient',
    component: ListSegmentClientComponent,
    data: { title: "listSegmentClient" }
  },
  {
    path: 'listgroupeSolidarite',
    component: ListGroupesolidariteComponent,
    data: { title: "listgroupeSolidarite" }
  },

  {
    path: 'listmembreGroupe',
    component: ListMembreGroupeComponent,
    data: { title: "listmembreGroupe" }
  },

  {
    path: 'listProfilRisqueKyc',
    component: ListProfilRisqueKycComponent,
    data: { title: "istProfilRisqueKyc" }
  },

  {
    path: 'listSanctionsFiltrage',
    component: ListSanctionsFiltrageComponent,
    data: { title: "listSanctionsFiltrage" }
  },

  {
    path: 'listConsentementClient',
    component: ListConsentementClientComponent,
    data: { title: "listConsentementClient" }
  },

  {
    path: 'listReclamationClient',
    component: ListReclamationClientComponent,
    data: { title: "listReclamationClient" }
  },
  {
    path: 'listHistorique',
    component: ListHistoriqueCommunicationComponent,
    data: { title: "listHistorique" }
  },

]
