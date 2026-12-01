import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { VIACEP_URL } from './api';

@Service()
export class CepService {
  private readonly http = inject(HttpClient);

  buscar(cep: string): Observable<Endereco | null> {
    const digitos = cep.replace(/\D/g, '');

    return this.http
      .get<ViaCepDTO>(`${VIACEP_URL}/${digitos}/json/`)
      .pipe(map((dto) => dto.erro
        ? null
        : {
            rua: dto.logradouro ?? '',
            bairro: dto.bairro ?? '',
            cidade: dto.localidade ?? '',
            uf: dto.uf ?? ''
          }));
  }
}

export interface Endereco {
  rua: string;
  bairro: string;
  cidade: string;
  uf: string;
}

interface ViaCepDTO {
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
  erro?: boolean | string;
}
