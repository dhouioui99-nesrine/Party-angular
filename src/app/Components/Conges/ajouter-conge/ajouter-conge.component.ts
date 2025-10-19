import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Conge } from 'src/app/Model/Conge.model';
import { Paycode } from 'src/app/Model/Paycode.model';
import { AuthServiceService } from 'src/app/Service/auth-service.service';
import { CongeService } from 'src/app/Service/conge.service';
import { EmplService } from 'src/app/Service/empl.service';
import { PaycodeService } from 'src/app/Service/paycode.service';

@Component({
  selector: 'app-ajouter-conge',
  templateUrl: './ajouter-conge.component.html',
  styleUrls: ['./ajouter-conge.component.css']
})
export class AjouterCongeComponent {
 conge: Conge = {
  
    empCode : "" ,
       firstname : "" ,
        approver  : "" ,
        start : "" ,
        end : "" ,
       reason : "" ,
        day  : "" ,
        paycode  : "" ,
        source  : "Application" ,
  };

paycode : Paycode[] = [];
empCode:any;
  constructor(
        private route: ActivatedRoute,
    private employeeService: CongeService,
 private paycodeservice : PaycodeService ,
    private authService: AuthServiceService,private router: Router,
  ) {}

  // 🔄 Appelé automatiquement au chargement du composant
ngOnInit(): void {
  // 1️⃣ Essayer de récupérer empCode depuis l'URL
  const empCodeFromRoute = this.route.snapshot.paramMap.get('empCode');

  if (empCodeFromRoute) {
    this.empCode = empCodeFromRoute;
    console.log('EmpCode récupéré depuis URL:', this.empCode);
  } else {
    // 2️⃣ Sinon, essayer de récupérer depuis le localStorage
    const empCodeFromStorage = localStorage.getItem('empCode');
    if (empCodeFromStorage) {
      this.empCode = empCodeFromStorage;
      console.log('EmpCode récupéré depuis localStorage:', this.empCode);
    } else {
      console.error('❌ Aucun empCode trouvé dans l’URL ni dans le localStorage !');
      // Optionnel : rediriger vers une page d’erreur ou login
      // this.router.navigate(['/login']);
      return; // Arrêter l'initialisation si pas d'empCode
    }
  }

  // 3️⃣ Assigner empCode au conge
  this.conge.empCode = this.empCode;

  // 4️⃣ Charger la liste des paycodes
  this.loadDepartments();
}

   loadDepartments(): void {
    this.paycodeservice.getEmployeeList().subscribe({
      next: (data) => {
        this.paycode = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des paycode', err);
      }
    });
  }

  onSubmit() {
    this.employeeService.addEmployee(this.conge).subscribe({
      next: (response) => {
        console.log('Congé ajouté avec succès:', response);
        alert('Congé ajouté avec succès!');
         this.router.navigate(['/dash', this.empCode]);
      },
      error: (error) => {
        console.error('Erreur lors de l\'ajout de Congé:', error);
        alert('Erreur lors de l\'ajout de Congé.');
      }
    });
  }

    logout() {
    this.authService.logout();   // supprime les tokens
    this.router.navigateByUrl('/login');  // redirection
  }

}
