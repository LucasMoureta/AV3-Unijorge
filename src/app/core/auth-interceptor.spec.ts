import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AuthService } from './auth-service';
import { authInterceptor } from './auth-interceptor';
import { API_URL, VIACEP_URL } from './api';

describe('authInterceptor', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.setItem('token', 'token-test');
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem('token');
  });

  it('sends the token to DummyJSON', () => {
    TestBed.inject(HttpClient).get(`${API_URL}/auth/me`).subscribe();

    const request = http.expectOne(`${API_URL}/auth/me`);
    expect(request.request.headers.get('Authorization')).toBe('Bearer token-test');
    request.flush({ id: 1 });
  });

  it('does not send an existing token with the login request', () => {
    TestBed.inject(HttpClient).post(`${API_URL}/auth/login`, {
      username: 'emilys',
      password: 'emilyspass'
    }).subscribe();

    const request = http.expectOne(`${API_URL}/auth/login`);
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({ accessToken: 'new-token' });
  });

  it('does not send the token to ViaCEP or lookalike domains', () => {
    const client = TestBed.inject(HttpClient);
    client.get(`${VIACEP_URL}/40140110/json/`).subscribe();
    client.get('https://dummyjson.com.evil.example/auth/me').subscribe();

    const viaCepRequest = http.expectOne(`${VIACEP_URL}/40140110/json/`);
    const lookalikeRequest = http.expectOne('https://dummyjson.com.evil.example/auth/me');
    expect(viaCepRequest.request.headers.has('Authorization')).toBe(false);
    expect(lookalikeRequest.request.headers.has('Authorization')).toBe(false);
    viaCepRequest.flush({});
    lookalikeRequest.flush({});
  });
});
