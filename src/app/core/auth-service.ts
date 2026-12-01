import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_URL } from './api';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenSignal = signal<string | null>(localStorage.getItem('token'));
  readonly token = this.tokenSignal.asReadonly();

  entrar(usuario: string, senha: string): Observable<RespostaLogin> {
    return this.http
      .post<RespostaLogin>(`${API_URL}/auth/login`, {
        username: usuario,
        password: senha
      })
      .pipe(tap((resposta) => {
        localStorage.setItem('token', resposta.accessToken);
        this.tokenSignal.set(resposta.accessToken);
      }));
  }

  perfil(): Observable<Perfil> {
    return this.http.get<Perfil>(`${API_URL}/auth/me`);
  }

  sair(): void {
    localStorage.removeItem('token');
    this.tokenSignal.set(null);
  }
}

export interface RespostaLogin {
  accessToken: string;
}

export interface Perfil {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
}
