import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AuthServiceService } from 'src/app/Service/auth-service.service';
import { CongeService } from 'src/app/Service/conge.service';
import { DepartementService } from 'src/app/Service/departement.service';
import { EmplService } from 'src/app/Service/empl.service';
import { ProjetService } from 'src/app/Service/projet.service';
import { TacheService } from 'src/app/Service/tache.service';
import { ChartOptions, ChartData } from 'chart.js';

@Component({
  selector: 'app-dashboard-admin',
  templateUrl: './dashboard-admin.component.html',
  styleUrls: ['./dashboard-admin.component.css']
})
export class DashboardAdminComponent implements OnInit {

  employeeCount: number = 0;
  conge: number = 0;
  tache: number = 0;
  pro: number = 0;
  teletravail2025: number = 0;
  ordre2025: number = 0;

  public pieChartData: ChartData<'pie', number[], string> = {
    labels: ['Présent', 'Absent', 'Télétravail', 'Congé', 'Département', 'Projet'],
    datasets: [{
      data: [],
      backgroundColor: [
        '#4CAF50', // Présent
        '#F44336', // Absent
        '#2196F3', // Télétravail
        '#FFC107', // Congé
        '#9C27B0', // Département
        '#00BCD4'  // Projet
      ],
    }]
  };

  public pieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      }
    }
  };

  public pieChartType: 'pie' = 'pie';

  constructor(
    private authService: AuthServiceService,
    private router: Router,
    private emplservice: EmplService,
    private congeService: CongeService,
    private projetservice: ProjetService,
    private tacheservice: TacheService
  ) {}

  ngOnInit(): void {
    this.loadAllData();
  }

  loadAllData(): void {
    // On charge toutes les données en même temps
    forkJoin([
      this.emplservice.getCount(),
      this.congeService.getCongeCountByYear(2024),
      this.congeService.getTeletravailCountByYear(2024),
      this.congeService.getOrdreCountByYear(2024),
      this.projetservice.getCount(),
      this.tacheservice.getCount()
    ]).subscribe(([empCount, congeCount, teleCount, ordreCount, proCount, tacheCount]) => {
      this.employeeCount = empCount;
      this.conge = congeCount;
      this.teletravail2025 = teleCount;
      this.ordre2025 = ordreCount;
      this.pro = proCount;
      this.tache = tacheCount;

      this.updatePieChartData(); // Mise à jour du graphique
    });
  }

  updatePieChartData(): void {
    // Recréation de l'objet pour forcer le rafraîchissement
    this.pieChartData = {
      ...this.pieChartData,
      datasets: [{
        ...this.pieChartData.datasets[0],
        data: [
          this.employeeCount || 0,    // Présent
          0,                           // Absent
          this.teletravail2025 || 0,   // Télétravail
          this.conge || 0,             // Congé
          this.ordre2025 || 0,         // Département
          this.pro || 0                // Projet
        ]
      }]
    };
  }

  logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/');
  }
}
