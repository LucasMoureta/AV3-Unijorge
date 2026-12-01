import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CepService } from './cep-service';
import { VIACEP_URL } from './api';

describe('CepService', () => {
  let service: CepService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CepService, provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(CepService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('normalizes the CEP and maps a ViaCEP result', () => {
    let endereco: unknown;
    service.buscar('40140-110').subscribe((result) => {
      endereco = result;
    });

    const request = http.expectOne(`${VIACEP_URL}/40140110/json/`);
    expect(request.request.method).toBe('GET');
    request.flush({
      logradouro: 'Avenida Sete de Setembro',
      bairro: 'Barra',
      localidade: 'Salvador',
      uf: 'BA'
    });

    expect(endereco).toEqual({
      rua: 'Avenida Sete de Setembro',
      bairro: 'Barra',
      cidade: 'Salvador',
      uf: 'BA'
    });
  });

  it('maps the ViaCEP not-found success response to null', () => {
    let endereco: unknown = 'not-checked';
    service.buscar('99999-999').subscribe((result) => {
      endereco = result;
    });

    http.expectOne(`${VIACEP_URL}/99999999/json/`).flush({ erro: true });

    expect(endereco).toBeNull();
  });
});
