import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ChartData, ChartOptions } from 'chart.js';
import { forkJoin } from 'rxjs';
import { AuthServiceService } from 'src/app/Service/auth-service.service';
import { CongeService } from 'src/app/Service/conge.service';
import { DepartementService } from 'src/app/Service/departement.service';
import { EmplService } from 'src/app/Service/empl.service';
import { ProjetService } from 'src/app/Service/projet.service';
import { TacheService } from 'src/app/Service/tache.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  empCode!: string;
  lastname!: string;
  employee: any = {};

  employeeCount: number = 0;
  conge: number = 0;
  tache: number = 0;
  pro: number = 0;
  teletravail2025: number = 0;
  ordre2025: number = 0;

  public pieChartData: ChartData<'pie', number[], string> = {
    labels: ['Présent', 'Absent', 'Télétravail', 'Congé', 'Département', 'Projet'],
    datasets: [{
      data: [], // sera rempli dynamiquement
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
    private route: ActivatedRoute,
    private emplservice: EmplService,
    private congeService: CongeService,
    private projetservice: ProjetService,
    private tacheservice: TacheService
  ) {}

  ngOnInit(): void {
    
    this.empCode = this.route.snapshot.paramMap.get('empCode')!;
    console.log('EmpCode récupéré depuis URL:', this.empCode);
    this.lastname = localStorage.getItem('lastname')!;
    console.log('lastname récupéré depuis localStorage:', this.lastname);

    this.loadEmployeeInfo();
    this.loadAllData();
  }

  loadEmployeeInfo(): void {
    const empCode = localStorage.getItem('empCode');
    if (!empCode) return;

    this.emplservice.getEmployeeByCode(empCode).subscribe({
      next: (res) => {
        if (Array.isArray(res) && res.length > 0) {
          this.employee = res[0];
        } else {
          this.employee = res;
        }
        console.log("Employé chargé :", this.employee);
      },
      error: (err) => console.error("Erreur lors du chargement de l'employé :", err)
    });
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
    // On recrée l'objet pour forcer le rafraîchissement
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
