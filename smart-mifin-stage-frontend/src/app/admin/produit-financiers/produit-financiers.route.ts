import { Route } from '@angular/router'
import { ListProduitCreditComponent } from './produit-credit/list-produit-credit/list-produit-credit.component'
import { ListProduitComponent } from './produit-epargnes/list-produit/list-produit.component'
import { ListProduitTontineComponent } from './produit-tontine/list-produit-tontine/list-produit-tontine.component'
import { ListModeleTauxComponent } from './parametrage/modele-taux/list-modele-taux/list-modele-taux.component'
import { ListTypeFraisComponent } from './parametrage/type-frais/list-type-frais/list-type-frais.component'
import { ListPeriodiciteComponent } from './parametrage/periodicite/list-periodicite/list-periodicite.component'
import { ListGrilleFraisProduitComponent } from './produit-credit/grille-frais/list-grille-frais-produit/list-grille-frais-produit.component'
import { ListProduitDatComponent } from './produit-epargnes/depot-a-terme/list-produit-dat/list-produit-dat.component'

export const PRODUITS_FINANCIERS_ROUTES: Route[] = [
  {
    path: 'produits-epargne',
    component: ListProduitComponent,
    data: { title: 'produits-epargne' },
  },
  {
    path: 'produits-credit',
    component: ListProduitCreditComponent,
    data: { title: 'produits-credit' },
  },

  {
    path: 'produits-tontine',
    component: ListProduitTontineComponent,
    data: { title: 'produits-tontine' },
  },
  {
    path: 'modele-taux',
    component: ListModeleTauxComponent,
    data: { title: 'modele-taux' },
  },

   {
    path: 'type-frais',
    component: ListTypeFraisComponent,
    data: { title: 'type-frais' },
  },

    {
    path: 'periodicite',
    component: ListPeriodiciteComponent,
    data: { title: 'periodicite' },
  },

  {
    path: 'grille-frais',
    component: ListGrilleFraisProduitComponent,
    data: { title: 'grille-frais' },
  },

  {
    path: 'produit-dat',
    component: ListProduitDatComponent,
    data: { title: 'produit-dat' },
  },

]
