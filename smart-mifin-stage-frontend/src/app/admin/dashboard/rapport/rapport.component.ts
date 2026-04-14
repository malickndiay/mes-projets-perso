import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbNavModule, NgbPaginationModule, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { NgApexchartsModule } from 'ng-apexcharts';

interface RapportPortefeuille {
  agence: string;
  nombreCredits: number;
  montantDecaisse: number;
  encoursTotal: number;
  remboursements: number;
  enRetard: number;
  par30: number;
}

interface RapportClient {
  id: string;
  nom: string;
  prenom: string;
  segment: string;
  dateAdhesion: Date;
  nombreCredits: number;
  montantTotal: number;
  soldeEnCours: number;
  statut: string;
}

interface RapportRecouvrement {
  agence: string;
  echeancePrevue: number;
  montantRecouvre: number;
  tauxRecouvrement: number;
  retard1_7: number;
  retard8_30: number;
  retard30Plus: number;
}

interface RapportEpargne {
  agence: string;
  nombreComptes: number;
  soldePrecedent: number;
  depots: number;
  retraits: number;
  soldeActuel: number;
  variation: number;
}

@Component({
  selector: 'app-rapport',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NgbNavModule,
    NgbPaginationModule,
    NgbDropdownModule,
    NgApexchartsModule,
    DecimalPipe
  ],
  templateUrl: './rapport.component.html',
  styleUrl: './rapport.component.scss'
})
export class RapportComponent implements OnInit {
  active = 1;

  // Filtres communs
  dateDebut: string = '';
  dateFin: string = '';
  agenceSelectionnee: string = 'TOUTES';

  agences = [
    'TOUTES',
    'Siège Central Dakar',
    'Agence Thiès',
    'Agence Saint-Louis',
    'Agence Kaolack',
    'Agence Ziguinchor',
    'Agence Matam'
  ];

  // États de chargement
  loadingPortefeuille = false;
  loadingClients = false;
  loadingRecouvrement = false;
  loadingEpargne = false;

  // Données Rapport Portefeuille
  rapportPortefeuille: RapportPortefeuille[] = [];
  totauxPortefeuille = {
    nombreCredits: 0,
    montantDecaisse: 0,
    encoursTotal: 0,
    remboursements: 0,
    enRetard: 0,
    par30: 0
  };

  // Données Rapport Clients
  rapportClients: RapportClient[] = [];
  displayedClients: RapportClient[] = [];
  pageClients = 1;
  pageSizeClients = 10;
  collectionSizeClients = 0;

  // Données Rapport Recouvrement
  rapportRecouvrement: RapportRecouvrement[] = [];
  totauxRecouvrement = {
    echeancePrevue: 0,
    montantRecouvre: 0,
    tauxRecouvrement: 0,
    retard1_7: 0,
    retard8_30: 0,
    retard30Plus: 0
  };

  // Données Rapport Épargne
  rapportEpargne: RapportEpargne[] = [];
  totauxEpargne = {
    nombreComptes: 0,
    soldePrecedent: 0,
    depots: 0,
    retraits: 0,
    soldeActuel: 0,
    variation: 0
  };

  // Graphiques
  chartPortefeuilleOptions: any;
  chartRecouvrementOptions: any;
  chartEpargneOptions: any;

  ngOnInit(): void {
    // Initialiser les dates (dernier mois)
    const today = new Date();
    this.dateFin = this.formatDate(today);
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    this.dateDebut = this.formatDate(firstDay);

    this.chargerDonnees();
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  chargerDonnees(): void {
    this.chargerRapportPortefeuille();
    this.chargerRapportClients();
    this.chargerRapportRecouvrement();
    this.chargerRapportEpargne();
  }

  chargerRapportPortefeuille(): void {
    this.loadingPortefeuille = true;

    setTimeout(() => {
      this.rapportPortefeuille = [
        {
          agence: 'Siège Central Dakar',
          nombreCredits: 1523,
          montantDecaisse: 2850000000,
          encoursTotal: 2100000000,
          remboursements: 750000000,
          enRetard: 88200000,
          par30: 4.2
        },
        {
          agence: 'Agence Thiès',
          nombreCredits: 892,
          montantDecaisse: 1620000000,
          encoursTotal: 1250000000,
          remboursements: 370000000,
          enRetard: 50000000,
          par30: 4.0
        },
        {
          agence: 'Agence Saint-Louis',
          nombreCredits: 654,
          montantDecaisse: 1180000000,
          encoursTotal: 890000000,
          remboursements: 290000000,
          enRetard: 35600000,
          par30: 4.0
        },
        {
          agence: 'Agence Kaolack',
          nombreCredits: 543,
          montantDecaisse: 980000000,
          encoursTotal: 720000000,
          remboursements: 260000000,
          enRetard: 36000000,
          par30: 5.0
        },
        {
          agence: 'Agence Ziguinchor',
          nombreCredits: 456,
          montantDecaisse: 820000000,
          encoursTotal: 610000000,
          remboursements: 210000000,
          enRetard: 24400000,
          par30: 4.0
        },
        {
          agence: 'Agence Matam',
          nombreCredits: 455,
          montantDecaisse: 850000000,
          encoursTotal: 630000000,
          remboursements: 220000000,
          enRetard: 31500000,
          par30: 5.0
        }
      ];

      this.calculerTotauxPortefeuille();
      this.chartPortefeuilleOptions = {
        series: [{
          name: 'Encours',
          data: this.rapportPortefeuille.map(r => r.encoursTotal / 1000000)
        }, {
          name: 'En Retard',
          data: this.rapportPortefeuille.map(r => r.enRetard / 1000000)
        }],
        chart: { type: 'bar', height: 350, toolbar: { show: false } },
        plotOptions: { bar: { horizontal: false, columnWidth: '55%', borderRadius: 4 } },
        dataLabels: { enabled: false },
        stroke: { show: true, width: 2, colors: ['transparent'] },
        xaxis: { categories: this.rapportPortefeuille.map(r => r.agence.split(' ').pop()) },
        yaxis: { title: { text: 'Montant (M FCFA)' } },
        fill: { opacity: 1 },
        colors: ['#3b82f6', '#ef4444'],
        legend: { position: 'top' }
      };

      this.loadingPortefeuille = false;
    }, 1000);
  }

  chargerRapportClients(): void {
    this.loadingClients = true;

    setTimeout(() => {
      this.rapportClients = [
        {
          id: 'CLI001',
          nom: 'DIOP',
          prenom: 'Amadou',
          segment: 'Urbain - Informel',
          dateAdhesion: new Date('2023-01-15'),
          nombreCredits: 3,
          montantTotal: 2500000,
          soldeEnCours: 850000,
          statut: 'Actif'
        },
        {
          id: 'CLI002',
          nom: 'NDIAYE',
          prenom: 'Fatou',
          segment: 'Agriculteur/Rural',
          dateAdhesion: new Date('2023-03-10'),
          nombreCredits: 2,
          montantTotal: 1800000,
          soldeEnCours: 620000,
          statut: 'Actif'
        },
        // Ajoutez plus de clients...
      ];

      this.collectionSizeClients = this.rapportClients.length;
      this.refreshClients();
      this.loadingClients = false;
    }, 1000);
  }

  chargerRapportRecouvrement(): void {
    this.loadingRecouvrement = true;

    setTimeout(() => {
      this.rapportRecouvrement = [
        {
          agence: 'Siège Central Dakar',
          echeancePrevue: 285000000,
          montantRecouvre: 273150000,
          tauxRecouvrement: 95.8,
          retard1_7: 8550000,
          retard8_30: 2850000,
          retard30Plus: 450000
        },
        {
          agence: 'Agence Thiès',
          echeancePrevue: 162000000,
          montantRecouvre: 155520000,
          tauxRecouvrement: 96.0,
          retard1_7: 4860000,
          retard8_30: 1296000,
          retard30Plus: 324000
        },
        {
          agence: 'Agence Saint-Louis',
          echeancePrevue: 118000000,
          montantRecouvre: 112100000,
          tauxRecouvrement: 95.0,
          retard1_7: 4130000,
          retard8_30: 1416000,
          retard30Plus: 354000
        },
        {
          agence: 'Agence Kaolack',
          echeancePrevue: 98000000,
          montantRecouvre: 92120000,
          tauxRecouvrement: 94.0,
          retard1_7: 3920000,
          retard8_30: 1568000,
          retard30Plus: 392000
        },
        {
          agence: 'Agence Ziguinchor',
          echeancePrevue: 82000000,
          montantRecouvre: 78720000,
          tauxRecouvrement: 96.0,
          retard1_7: 2460000,
          retard8_30: 656000,
          retard30Plus: 164000
        },
        {
          agence: 'Agence Matam',
          echeancePrevue: 85000000,
          montantRecouvre: 80750000,
          tauxRecouvrement: 95.0,
          retard1_7: 2975000,
          retard8_30: 1020000,
          retard30Plus: 255000
        }
      ];

      this.calculerTotauxRecouvrement();

      this.chartRecouvrementOptions = {
        series: this.rapportRecouvrement.map(r => r.tauxRecouvrement),
        chart: { type: 'radialBar', height: 350 },
        plotOptions: {
          radialBar: {
            dataLabels: {
              name: { fontSize: '16px' },
              value: { fontSize: '14px', formatter: (val: number) => val.toFixed(1) + '%' },
              total: { show: true, label: 'Moyenne', formatter: () => this.totauxRecouvrement.tauxRecouvrement.toFixed(1) + '%' }
            }
          }
        },
        labels: this.rapportRecouvrement.map(r => r.agence.split(' ').pop() || ''),
        colors: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']
      };

      this.loadingRecouvrement = false;
    }, 1000);
  }

  chargerRapportEpargne(): void {
    this.loadingEpargne = true;

    setTimeout(() => {
      this.rapportEpargne = [
        {
          agence: 'Siège Central Dakar',
          nombreComptes: 3256,
          soldePrecedent: 1200000000,
          depots: 185000000,
          retraits: 125000000,
          soldeActuel: 1260000000,
          variation: 5.0
        },
        {
          agence: 'Agence Thiès',
          nombreComptes: 1842,
          soldePrecedent: 680000000,
          depots: 98000000,
          retraits: 72000000,
          soldeActuel: 706000000,
          variation: 3.8
        },
        {
          agence: 'Agence Saint-Louis',
          nombreComptes: 1345,
          soldePrecedent: 520000000,
          depots: 78000000,
          retraits: 65000000,
          soldeActuel: 533000000,
          variation: 2.5
        },
        {
          agence: 'Agence Kaolack',
          nombreComptes: 987,
          soldePrecedent: 380000000,
          depots: 52000000,
          retraits: 48000000,
          soldeActuel: 384000000,
          variation: 1.1
        },
        {
          agence: 'Agence Ziguinchor',
          nombreComptes: 856,
          soldePrecedent: 310000000,
          depots: 45000000,
          retraits: 38000000,
          soldeActuel: 317000000,
          variation: 2.3
        },
        {
          agence: 'Agence Matam',
          nombreComptes: 648,
          soldePrecedent: 240000000,
          depots: 32000000,
          retraits: 28000000,
          soldeActuel: 244000000,
          variation: 1.7
        }
      ];

      this.calculerTotauxEpargne();

      this.chartEpargneOptions = {
        series: [{
          name: 'Dépôts',
          data: this.rapportEpargne.map(r => r.depots / 1000000)
        }, {
          name: 'Retraits',
          data: this.rapportEpargne.map(r => r.retraits / 1000000)
        }],
        chart: { type: 'area', height: 350, toolbar: { show: false } },
        dataLabels: { enabled: false },
        stroke: { curve: 'smooth', width: 2 },
        xaxis: { categories: this.rapportEpargne.map(r => r.agence.split(' ').pop()) },
        yaxis: { title: { text: 'Montant (M FCFA)' } },
        colors: ['#10b981', '#ef4444'],
        legend: { position: 'top' },
        fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.7, opacityTo: 0.3 } }
      };

      this.loadingEpargne = false;
    }, 1000);
  }

  calculerTotauxPortefeuille(): void {
    this.totauxPortefeuille = this.rapportPortefeuille.reduce((acc, item) => ({
      nombreCredits: acc.nombreCredits + item.nombreCredits,
      montantDecaisse: acc.montantDecaisse + item.montantDecaisse,
      encoursTotal: acc.encoursTotal + item.encoursTotal,
      remboursements: acc.remboursements + item.remboursements,
      enRetard: acc.enRetard + item.enRetard,
      par30: 0
    }), {
      nombreCredits: 0,
      montantDecaisse: 0,
      encoursTotal: 0,
      remboursements: 0,
      enRetard: 0,
      par30: 0
    });

    this.totauxPortefeuille.par30 = (this.totauxPortefeuille.enRetard / this.totauxPortefeuille.encoursTotal) * 100;
  }

  calculerTotauxRecouvrement(): void {
    this.totauxRecouvrement = this.rapportRecouvrement.reduce((acc, item) => ({
      echeancePrevue: acc.echeancePrevue + item.echeancePrevue,
      montantRecouvre: acc.montantRecouvre + item.montantRecouvre,
      tauxRecouvrement: 0,
      retard1_7: acc.retard1_7 + item.retard1_7,
      retard8_30: acc.retard8_30 + item.retard8_30,
      retard30Plus: acc.retard30Plus + item.retard30Plus
    }), {
      echeancePrevue: 0,
      montantRecouvre: 0,
      tauxRecouvrement: 0,
      retard1_7: 0,
      retard8_30: 0,
      retard30Plus: 0
    });

    this.totauxRecouvrement.tauxRecouvrement = (this.totauxRecouvrement.montantRecouvre / this.totauxRecouvrement.echeancePrevue) * 100;
  }

  calculerTotauxEpargne(): void {
    this.totauxEpargne = this.rapportEpargne.reduce((acc, item) => ({
      nombreComptes: acc.nombreComptes + item.nombreComptes,
      soldePrecedent: acc.soldePrecedent + item.soldePrecedent,
      depots: acc.depots + item.depots,
      retraits: acc.retraits + item.retraits,
      soldeActuel: acc.soldeActuel + item.soldeActuel,
      variation: 0
    }), {
      nombreComptes: 0,
      soldePrecedent: 0,
      depots: 0,
      retraits: 0,
      soldeActuel: 0,
      variation: 0
    });

    this.totauxEpargne.variation = ((this.totauxEpargne.soldeActuel - this.totauxEpargne.soldePrecedent) / this.totauxEpargne.soldePrecedent) * 100;
  }

  refreshClients(): void {
    this.displayedClients = this.rapportClients.slice(
      (this.pageClients - 1) * this.pageSizeClients,
      (this.pageClients - 1) * this.pageSizeClients + this.pageSizeClients
    );
  }

  onPageChangeClients(): void {
    this.refreshClients();
  }

  initGraphiques(): void {
    // Graphique Portefeuille par agence
    this.chartPortefeuilleOptions = {
      series: [{
        name: 'Encours',
        data: this.rapportPortefeuille.map(r => r.encoursTotal / 1000000)
      }, {
        name: 'En Retard',
        data: this.rapportPortefeuille.map(r => r.enRetard / 1000000)
      }],
      chart: {
        type: 'bar',
        height: 350,
        toolbar: { show: false }
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '55%',
          borderRadius: 4
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent']
      },
      xaxis: {
        categories: this.rapportPortefeuille.map(r => r.agence.split(' ').pop())
      },
      yaxis: {
        title: {
          text: 'Montant (M FCFA)'
        }
      },
      fill: {
        opacity: 1
      },
      colors: ['#3b82f6', '#ef4444'],
      legend: {
        position: 'top'
      }
    };

    // Graphique Recouvrement
    this.chartRecouvrementOptions = {
      series: this.rapportRecouvrement.map(r => r.tauxRecouvrement),
      chart: {
        type: 'radialBar',
        height: 350
      },
      plotOptions: {
        radialBar: {
          dataLabels: {
            name: {
              fontSize: '16px'
            },
            value: {
              fontSize: '14px',
              formatter: (val: number) => val.toFixed(1) + '%'
            },
            total: {
              show: true,
              label: 'Moyenne',
              formatter: () => this.totauxRecouvrement.tauxRecouvrement.toFixed(1) + '%'
            }
          }
        }
      },
      labels: this.rapportRecouvrement.map(r => r.agence.split(' ').pop() || ''),
      colors: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']
    };

    // Graphique Épargne
    this.chartEpargneOptions = {
      series: [{
        name: 'Dépôts',
        data: this.rapportEpargne.map(r => r.depots / 1000000)
      }, {
        name: 'Retraits',
        data: this.rapportEpargne.map(r => r.retraits / 1000000)
      }],
      chart: {
        type: 'area',
        height: 350,
        toolbar: { show: false }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: 'smooth',
        width: 2
      },
      xaxis: {
        categories: this.rapportEpargne.map(r => r.agence.split(' ').pop())
      },
      yaxis: {
        title: {
          text: 'Montant (M FCFA)'
        }
      },
      colors: ['#10b981', '#ef4444'],
      legend: {
        position: 'top'
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.3
        }
      }
    };
  }

  exportExcel(type: string): void {
    console.log('Export Excel:', type);
    // Implémenter l'export Excel
  }

  exportPDF(type: string): void {
    console.log('Export PDF:', type);
    // Implémenter l'export PDF
  }

  imprimerRapport(type: string): void {
    console.log('Imprimer:', type);
    window.print();
  }

  formatNumber(num: number): string {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + ' Mrd';
    } else if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + ' M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + ' K';
    }
    return num.toString();
  }
}
