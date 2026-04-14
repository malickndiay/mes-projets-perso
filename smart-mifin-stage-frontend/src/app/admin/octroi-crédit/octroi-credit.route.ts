import { Route } from '@angular/router'
import {
  ListDemandeCreditComponent
} from '@/app/admin/octroi-crédit/demande-credit/list-demande-credit/list-demande-credit.component'
import {
  ListEvaluationFinanciereComponent
} from '@/app/admin/octroi-crédit/evaluation-financiere/list-evaluation-financiere/list-evaluation-financiere.component'
import {
  ListScoringClientComponent
} from '@/app/admin/octroi-crédit/scoring-client/list-scoring-client/list-scoring-client.component'
import {
  ListComiteCreditDecisionComponent
} from '@/app/admin/octroi-crédit/comite-credit-decision/list-comite-credit-decision/list-comite-credit-decision.component'
import {
  ListAvisConformiteRisqueComponent
} from '@/app/admin/octroi-crédit/avis-conformite-risque/list-avis-conformite-risque/list-avis-conformite-risque.component'
import {
  ListGarantiePretComponent
} from '@/app/admin/octroi-crédit/garanties-pret/list-garanties-pret/list-garanties-pret.component'
import {
  ListHistoriqueValeurGarantieComponent
} from '@/app/admin/octroi-crédit/historique-valeur-garantie/list-historique-valeur-garantie/list-historique-valeur-garantie.component'


export const DEMANDE_CREDIT_ROUTES: Route[] = [
  {
    path: 'demande-credit',
    component: ListDemandeCreditComponent,
    data: { title: 'Demande de crédit' },
  },

  {
    path: 'evaluation-financiere',
    component: ListEvaluationFinanciereComponent,
    data: { title: 'Evaluation financière' },
  },

  {
    path: 'scoring-client',
    component:ListScoringClientComponent,
    data: { title: 'Scoring client' },
  },

  {
    path: 'comite-credit-decision',
    component:ListComiteCreditDecisionComponent,
    data: { title: 'Comité de décision' },
  },

  {
    path: 'avis-conformite-risque',
    component:ListAvisConformiteRisqueComponent,
    data: { title: 'Avis de conformité risque' },
  },

  {
    path: 'garanties-pret',
    component:ListGarantiePretComponent,
    data: { title: 'Garanties du prêt' },
  },

  {
    path: 'historique-valeur-garantie',
    component:ListHistoriqueValeurGarantieComponent,
    data: { title: 'Historique de la valeur des garanties' },
  },
]
