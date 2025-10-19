import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RegisterResponse } from 'src/app/Model/Auth.model';
import { AuthServiceService } from 'src/app/Service/auth-service.service';

@Component({
  selector: 'app-verify-mfa',
  templateUrl: './verify-mfa.component.html',
  styleUrls: ['./verify-mfa.component.css']
})
export class VerifyMFAComponent implements OnInit {

  qrCode: string | null = null; // ✅ utilisé dans le HTML
  email: string | null = null;
  mfaCode: string = '';         // ✅ utilisé dans le HTML
  errorMessage: string = '';

  constructor(private authService: AuthServiceService, private router: Router) {}

  ngOnInit(): void {
    // On récupère les infos stockées après l'inscription
    this.qrCode = localStorage.getItem('qrCode');
    this.email = localStorage.getItem('email');
  }

  // ✅ Méthode utilisée par le bouton (click)="verifyMfaCode()"
  verifyMfaCode(): void {
    if (!this.mfaCode || this.mfaCode.length !== 6) {
      this.errorMessage = 'Veuillez entrer un code MFA valide à 6 chiffres.';
      return;
    }

    if (!this.email) {
      this.errorMessage = 'Email manquant, impossible de vérifier le code.';
      return;
    }

    this.authService.verifyTwoFactor(this.email, this.mfaCode).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.accessToken);
        localStorage.removeItem('qrCode');
        localStorage.removeItem('email');
        this.router.navigate(['/login']);
      },
      error: () => {
        this.errorMessage = 'Code MFA invalide, veuillez réessayer.';
      }
    });
  
}}