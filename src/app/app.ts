import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth-service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'agenda-unijorge';
  readonly auth = inject(AuthService);

  constructor(private readonly router: Router) {}

  sair(): void {
    this.auth.sair();
    void this.router.navigate(['/entrar']);
  }
}