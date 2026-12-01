import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'entrar',
    loadComponent: () => import('./pages/entrar/entrar').then((m) => m.EntrarComponent)
  },
  {
    path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil').then((m) => m.PerfilComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'home', 
    loadComponent: () => import('./home/home').then(m => (m as any).HomeComponent || Object.values(m)[0]) 
  },
  { 
    path: 'pessoas', 
    loadComponent: () => import('./pessoa/pessoa.component').then(m => (m as any).PessoaComponent || Object.values(m)[0]) 
  },
  {
    path: 'empresa',
    loadComponent: () => import('./empresa/empresa.component').then(m => (m as any).EmpresaComponent || Object.values(m)[0])
  },
  {
    path: 'eventos',
    loadComponent: () => import('./evento/evento.component').then(m => (m as any).EventoComponent || Object.values(m)[0])
  },
  {
    path: 'formulario-padrao',
    loadComponent: () => import('./formulario-padrao/formulario-padrao').then(m => m.FormularioPadraoComponent)
  },
  { 
    path: '**', 
    loadComponent: () => import('./nao-encontrada/nao-encontrada').then(m => (m as any).NaoEncontradaComponent || Object.values(m)[0]) 
  }
];
