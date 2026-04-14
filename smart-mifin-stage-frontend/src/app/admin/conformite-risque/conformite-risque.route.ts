import { Route } from '@angular/router'
import { ListRatiosPrudentielsCalculComponent } from './conformite-prudentielle/ratio/list-ratios-prudentiels-calcul/list-ratios-prudentiels-calcul.component'
import { ListViolationRegleControleComponent } from './conformite-prudentielle/violation-des-regles/violation-regles/list-violation-regle-controle/list-violation-regle-controle.component'
import { ListAlerteLBCFTComponent } from './lbc-ft/alerte/list-alerte-lbcft/list-alerte-lbcft.component'
import { ListClientsSanctionnesComponent } from './lbc-ft/client-sanctionnees/list-clients-sanctionnes/list-clients-sanctionnes.component'
import { ListBICInterrogationComponent } from './BIC/intterrogation/list-bic-interrogation/list-bic-interrogation.component'
import { ListBICConsentementComponent } from './BIC/consentement/list-bic-consentement/list-bic-consentement.component'
import { ListBICAlimentationFluxComponent } from './BIC/alimentation/list-bic-alimentation-flux/list-bic-alimentation-flux.component'
import { ListPolitiqueOrganisationnelleComponent } from './politique-procedure/politique/list-politique-organisationnelle/list-politique-organisationnelle.component'



export const CONFORMITE_RISQUE_ROUTES: Route[] = [
  {
    path: 'client-sanctionnes',
    component: ListClientsSanctionnesComponent,
    data: { title: 'client-sanctionnes' },
  },
  {
    path: 'alerte-lbcf',
    component: ListAlerteLBCFTComponent,
    data: { title: 'alerte-lbcf' },
  },
  {
    path: 'decision-lbcf',
    component: ListAlerteLBCFTComponent,
    data: { title: 'decision-lbcf' },
  },
  {
    path: 'ratio',
    component: ListRatiosPrudentielsCalculComponent,
    data: { title: 'ratio' },
  },
   {
    path: 'violation-regle',
    component: ListViolationRegleControleComponent,
    data: { title: 'violation-regle' },
  },
  {
    path: 'cartographi',
    component: ListViolationRegleControleComponent,
    data: { title: 'cartographi' },
  },
  {
    path: 'incident-majeur',
    component: ListViolationRegleControleComponent,
    data: { title: 'incident-majeur' },
  },
  {
    path: 'interrogation',
    component: ListBICInterrogationComponent,
    data: { title: 'interrogation' },
  },
  {
    path: 'consentement',
    component: ListBICConsentementComponent,
    data: { title: 'consentement' },
  },
  {
    path: 'alimentation',
    component: ListBICAlimentationFluxComponent,
    data: { title: 'alimentation' },
  },
  {
    path: 'politique',
    component: ListPolitiqueOrganisationnelleComponent,
    data: { title: 'politique' },
  },

]
