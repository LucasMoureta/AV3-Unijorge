import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService, Perfil } from '../../core/auth-service';
import { CepService, Endereco } from '../../core/cep-service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class PerfilComponent implements OnInit {
  readonly perfil = signal<Perfil | null>(null);
  readonly endereco = signal<Endereco | null>(null);
  carregandoPerfil = true;
  buscandoCep = false;
  erroPerfil = '';
  erroCep = '';
  cep = '';

  constructor(
    private readonly auth: AuthService,
    private readonly cepService: CepService
  ) {}

  ngOnInit(): void {
    this.auth.perfil().subscribe({
      next: (perfil) => {
        this.perfil.set(perfil);
        this.carregandoPerfil = false;
      },
      error: () => {
        this.carregandoPerfil = false;
        this.erroPerfil = 'Não foi possível carregar o perfil.';
      }
    });
  }

  buscarCep(): void {
    const digitos = this.cep.replace(/\D/g, '');
    if (!digitos) {
      this.erroCep = 'Informe um CEP para consultar.';
      this.endereco.set(null);
      return;
    }

    this.erroCep = '';
    this.endereco.set(null);
    this.buscandoCep = true;
    this.cepService.buscar(this.cep).subscribe({
      next: (endereco) => {
        this.buscandoCep = false;
        this.endereco.set(endereco);
        if (!endereco) this.erroCep = 'CEP não encontrado.';
      },
      error: () => {
        this.buscandoCep = false;
        this.erroCep = 'Não foi possível consultar o CEP.';
      }
    });
  }
}
