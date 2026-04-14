import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { NgApexchartsModule } from 'ng-apexcharts';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType, Chart } from 'chart.js';

import {
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  DoughnutController,
  ArcElement,
  Legend,
  Tooltip
} from 'chart.js';


@Component({
  selector: 'app-tableau-bord',
  standalone: true,
  imports: [
    CommonModule,
    NgbNavModule,
    NgApexchartsModule,
    BaseChartDirective,
    DecimalPipe
  ],
  templateUrl: './tableau-bord.component.html',
  styleUrl: './tableau-bord.component.scss'
})
export class TableauBordComponent implements OnInit {
  active = 1;

  // Statistiques générales
  stats = {
    totalClients: 15847,
    clientsActifs: 12650,
    tauxActivation: 79.8,
    nouveauxClients: 342,

    portfolioCredit: 8500000000,
    nombreCredits: 4523,
    montantMoyenCredit: 1879000,
    creditDecaisses: 245000000,

    totalEpargne: 3200000000,
    nombreComptesEpargne: 8934,
    soldeMoyenEpargne: 358000,
    depotsMois: 125000000,

    par30: 4.2,
    tauxRecouvrement: 95.8,
    creditEnRetard: 357000000,
    provisionnement: 89250000
  };

  // === GRAPHIQUES VUE D'ENSEMBLE ===

  // Evolution clients (ApexCharts - Line)
  evolutionClientsOptions: any = {
    series: [{
      name: 'Clients Actifs',
      data: [9500, 10200, 10800, 11200, 11650, 12100, 12650]
    }, {
      name: 'Nouveaux Clients',
      data: [520, 480, 550, 600, 520, 580, 620]
    }],
    chart: {
      height: 350,
      type: 'line',
      toolbar: { show: false },
      zoom: { enabled: false }
    },
    colors: ['#3b82f6', '#10b981'],
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 3 },
    xaxis: {
      categories: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil']
    },
    yaxis: [{
      title: { text: 'Clients Actifs' }
    }, {
      opposite: true,
      title: { text: 'Nouveaux Clients' }
    }],
    legend: {
      position: 'top',
      horizontalAlign: 'right'
    }
  };

  // Répartition par segment (ApexCharts - Donut)
  repartitionSegmentOptions: any = {
    series: [4523, 3256, 2845, 1523, 700],
    chart: {
      type: 'donut',
      height: 350
    },
    labels: ['Urbain - Informel', 'Agriculteur/Rural', 'Groupe Solidaire', 'MSME', 'Autres'],
    colors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'],
    legend: {
      position: 'bottom'
    },
    plotOptions: {
      pie: {
        donut: {
          size: '65%'
        }
      }
    }
  };

  // === GRAPHIQUES PORTEFEUILLE CRÉDIT ===

  // Encours crédit par mois (Chart.js - Bar)
  encoursBarChartData: ChartData<'bar'> = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil'],
    datasets: [
      {
        label: 'Décaissements',
        data: [185000, 220000, 198000, 245000, 210000, 235000, 245000],
        backgroundColor: '#3b82f6',
        borderRadius: 8
      },
      {
        label: 'Remboursements',
        data: [145000, 165000, 158000, 185000, 172000, 195000, 208000],
        backgroundColor: '#10b981',
        borderRadius: 8
      }
    ]
  };

  encoursBarChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => {
            return (Number(value) / 1000).toFixed(0) + 'M FCFA';
          }
        }
      }
    }
  };

  encoursBarChartType: ChartType = 'bar';

  // Répartition par type de crédit (ApexCharts - Pie)
  typeCreditOptions: any = {
    series: [3200, 2800, 2150, 1800, 1200],
    chart: {
      type: 'pie',
      height: 350
    },
    labels: ['Agriculture', 'Commerce', 'Élevage', 'Artisanat', 'Habitat'],
    colors: ['#10b981', '#f59e0b', '#3b82f6', '#ef4444', '#8b5cf6'],
    legend: {
      position: 'bottom'
    }
  };

  // Durée moyenne des crédits (ApexCharts - Bar horizontal)
  dureeCreditOptions: any = {
    series: [{
      name: 'Nombre de crédits',
      data: [450, 1250, 1850, 890, 83]
    }],
    chart: {
      type: 'bar',
      height: 350,
      toolbar: { show: false }
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: true,
        barHeight: '70%'
      }
    },
    colors: ['#3b82f6'],
    dataLabels: {
      enabled: false
    },
    xaxis: {
      categories: ['3-6 mois', '6-12 mois', '12-24 mois', '24-36 mois', '36+ mois']
    }
  };

  // === GRAPHIQUES ÉPARGNE ===

  // Evolution de l'épargne (ApexCharts - Area)
  evolutionEpargneOptions: any = {
    series: [{
      name: 'Épargne Collectée',
      data: [2650, 2780, 2850, 2920, 3050, 3120, 3200]
    }],
    chart: {
      height: 350,
      type: 'area',
      toolbar: { show: false }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      width: 2
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.3,
        stops: [0, 90, 100]
      }
    },
    colors: ['#10b981'],
    xaxis: {
      categories: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil']
    },
    yaxis: {
      labels: {
        formatter: (value: number) => {
          return (value / 1000).toFixed(0) + 'M FCFA';
        }
      }
    }
  };

  // Répartition produits d'épargne (Chart.js - Doughnut)
  produitsEpargneData: ChartData<'doughnut'> = {
    labels: ['Épargne Ordinaire', 'Épargne à Terme', 'Épargne Projet', 'Épargne Scolaire'],
    datasets: [{
      data: [1800, 850, 350, 200],
      backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
      borderWidth: 0
    }]
  };

  produitsEpargneOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      }
    }
  };

  produitsEpargneType: ChartType = 'doughnut';

  // === GRAPHIQUES PERFORMANCE ===

  // KPIs mensuels (ApexCharts - Mixed)
  kpisOptions: any = {
    series: [{
      name: 'Taux de Recouvrement',
      type: 'column',
      data: [94.5, 95.2, 94.8, 95.5, 95.8, 96.1, 95.8]
    }, {
      name: 'PAR 30',
      type: 'line',
      data: [5.5, 4.8, 5.2, 4.5, 4.2, 3.9, 4.2]
    }],
    chart: {
      height: 350,
      type: 'line',
      toolbar: { show: false }
    },
    stroke: {
      width: [0, 3]
    },
    dataLabels: {
      enabled: true,
      enabledOnSeries: [1]
    },
    colors: ['#10b981', '#ef4444'],
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil'],
    yaxis: [{
      title: {
        text: 'Taux de Recouvrement (%)',
      },
      min: 90,
      max: 100
    }, {
      opposite: true,
      title: {
        text: 'PAR 30 (%)',
      },
      min: 0,
      max: 10
    }],
    legend: {
      position: 'top'
    }
  };

  // Rentabilité par agence (Chart.js - Bar)
  rentabiliteAgenceData: ChartData<'bar'> = {
    labels: ['Siège Dakar', 'Thiès', 'Saint-Louis', 'Kaolack', 'Ziguinchor', 'Matam'],
    datasets: [{
      label: 'ROA (%)',
      data: [3.2, 2.8, 3.5, 2.1, 2.9, 1.8],
      backgroundColor: '#3b82f6',
      borderRadius: 8
    }]
  };

  rentabiliteAgenceOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y' as const,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        beginAtZero: true
      }
    }
  };

  rentabiliteAgenceType: ChartType = 'bar';

  // === GRAPHIQUES RISQUES ===

  // Évolution PAR (ApexCharts - Line)
  evolutionPAROptions: any = {
    series: [{
      name: 'PAR 1',
      data: [2.1, 2.3, 1.9, 2.0, 1.8, 1.9, 2.0]
    }, {
      name: 'PAR 30',
      data: [5.5, 4.8, 5.2, 4.5, 4.2, 3.9, 4.2]
    }, {
      name: 'PAR 90',
      data: [3.2, 2.8, 3.1, 2.5, 2.3, 2.1, 2.2]
    }],
    chart: {
      height: 350,
      type: 'line',
      toolbar: { show: false }
    },
    colors: ['#f59e0b', '#ef4444', '#dc2626'],
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth',
      width: 3
    },
    xaxis: {
      categories: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil']
    },
    yaxis: {
      title: {
        text: 'Pourcentage (%)'
      }
    },
    legend: {
      position: 'top'
    }
  };

  // Crédits à risque par segment (Chart.js - Stacked Bar)
  risqueSegmentData: ChartData<'bar'> = {
    labels: ['Urbain', 'Rural', 'Groupe', 'MSME', 'Autres'],
    datasets: [
      {
        label: 'Sain',
        data: [4200, 2900, 2500, 1350, 600],
        backgroundColor: '#10b981',
        borderRadius: 8
      },
      {
        label: 'À Risque',
        data: [323, 356, 345, 173, 100],
        backgroundColor: '#f59e0b',
        borderRadius: 8
      },
      {
        label: 'En Perte',
        data: [0, 0, 0, 0, 0],
        backgroundColor: '#ef4444',
        borderRadius: 8
      }
    ]
  };

  risqueSegmentOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      }
    },
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
        beginAtZero: true
      }
    }
  };

  risqueSegmentType: ChartType = 'bar';

  constructor() {
    Chart.register(
      BarController,
      BarElement,
      CategoryScale,
      LinearScale,
      DoughnutController,
      ArcElement,
      Legend,
      Tooltip
    );
  }

  ngOnInit(): void {

  }

  // Méthode helper pour formater les nombres
  formatNumber(num: number): string {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + 'Mrd';
    } else if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }
}
