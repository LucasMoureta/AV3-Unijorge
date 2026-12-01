import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AuthService } from './auth-service';
import { API_URL } from './api';

describe('AuthService', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.removeItem('token');
    TestBed.configureTestingModule({
      providers: [AuthService, provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem('token');
  });

  it('stores the access token after successful login', () => {
    let responseToken = '';
    service.entrar('emilys', 'emilyspass').subscribe((response) => {
      responseToken = response.accessToken;
    });

    const request = http.expectOne(`${API_URL}/auth/login`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ username: 'emilys', password: 'emilyspass' });
    request.flush({ accessToken: 'jwt-test-token' });

    expect(responseToken).toBe('jwt-test-token');
    expect(service.token()).toBe('jwt-test-token');
    expect(localStorage.getItem('token')).toBe('jwt-test-token');
  });

  it('does not store a token after a rejected login', () => {
    service.entrar('emilys', 'wrong-password').subscribe({ error: () => undefined });
    const request = http.expectOne(`${API_URL}/auth/login`);
    request.flush({ message: 'Invalid credentials' }, { status: 400, statusText: 'Bad Request' });

    expect(service.token()).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('loads the profile endpoint', () => {
    service.perfil().subscribe();
    const request = http.expectOne(`${API_URL}/auth/me`);
    expect(request.request.method).toBe('GET');
    request.flush({ id: 1, username: 'emilys', firstName: 'Emily', lastName: 'Johnson' });
  });
});
