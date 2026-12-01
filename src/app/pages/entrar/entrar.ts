import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth-service';

@Component({
  selector: 'app-entrar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './entrar.html',
  styleUrl: './entrar.css'
})
export class EntrarComponent {
  usuario = '';
  senha = '';
  erro = '';
  carregando = false;

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  get autenticado(): boolean {
    return this.auth.token() !== null;
  }

  entrar(): void {
    if (this.carregando || !this.usuario.trim() || !this.senha) return;

    this.erro = '';
    this.carregando = true;
    this.auth.entrar(this.usuario.trim(), this.senha).subscribe({
      next: () => {
        this.carregando = false;
        void this.router.navigate(['/perfil']);
      },
      error: () => {
        this.carregando = false;
        this.erro = 'Usuário ou senha inválidos.';
      }
    });
  }
}
