import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthService } from './auth-service';
import { API_URL } from './api';
import { erroInterceptor } from './erro-interceptor';

describe('erroInterceptor', () => {
  let http: HttpTestingController;
  let auth: AuthService;

  beforeEach(() => {
    localStorage.setItem('token', 'token-test');
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        provideRouter([]),
        provideHttpClient(withInterceptors([erroInterceptor])),
        provideHttpClientTesting()
      ]
    });
    http = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
    vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem('token');
  });

  it('clears the token and redirects on 401 while propagating the error', () => {
    let status = 0;
    TestBed.inject(HttpClient).get(`${API_URL}/auth/me`).subscribe({
      error: (error: { status: number }) => {
        status = error.status;
      }
    });

    http.expectOne(`${API_URL}/auth/me`).flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(status).toBe(401);
    expect(auth.token()).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/entrar']);
  });

  it('does not clear the session or redirect on a non-401 error', () => {
    TestBed.inject(HttpClient).get(`${API_URL}/auth/login`).subscribe({ error: () => undefined });

    http.expectOne(`${API_URL}/auth/login`).flush({}, { status: 400, statusText: 'Bad Request' });

    expect(auth.token()).toBe('token-test');
    expect(localStorage.getItem('token')).toBe('token-test');
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
  });
});
