import { Route } from '@angular/router'

import {
  ListPlanComptableComponent
} from '@/app/admin/comptabilité-finance/plan-comptable/list-plan-comptable/list-plan-comptable.component'
import {
  ListSchemasEcrituresAutoComponent
} from '@/app/admin/comptabilité-finance/schemas-ecritures-auto/list-schemas-ecritures-auto/list-schemas-ecritures-auto.component'
import {
  ListEcritureComptableComponent
} from '@/app/admin/comptabilité-finance/ecriture-comptable/list-ecriture-comptable/list-ecriture-comptable.component'
import {ListImmobilisationComponent} from "./immobilisation/list-immobilisation/list-immobilisation.component";
import {ListAmortissementComponent} from "./amortissement/list-amortissement/list-amortissement.component";
import {ListBudgetComponent} from "./budget/list-budget/list-budget.component";
import {ListAnalyseEcartComponent} from "./analyse-ecart/list-analyse-ecart/list-analyse-ecart.component";
import {ListDeclarationTaxeComponent} from "./declaration-taxe/list-declaration-taxe/list-declaration-taxe.component";


export const COMPTABILITE_FINANCE_ROUTES: Route[] = [
  {
    path: 'plan-comptable',
    component: ListPlanComptableComponent,
    data: { title: 'Plan Comptable' },
  },

  {
    path: 'schemas-ecritures-auto',
    component: ListSchemasEcrituresAutoComponent,
    data: { title: 'Schemas d\'écritures automatiques' },
  },

  {
    path: 'ecriture-comptable',
    component:ListEcritureComptableComponent,
    data: { title: 'Ecriture comptable' },
  },

  {
    path: 'imobilisation',
    component:ListImmobilisationComponent,
    data: { title: 'Imobilisation' },
  },

  {
    path: 'amortissement',
    component:ListAmortissementComponent,
    data: { title: 'Amortissement' },
  },

  {
    path: 'budget',
    component:ListBudgetComponent,
    data: { title: 'Budget' },
  },

  {
    path: 'analyseEcart',
    component:ListAnalyseEcartComponent,
    data: { title: 'AnalyseEcart' },
  },
  {
    path: 'declarationTaxe',
    component:ListDeclarationTaxeComponent,
    data: { title: 'DeclarationTaxe' },
  },
]
