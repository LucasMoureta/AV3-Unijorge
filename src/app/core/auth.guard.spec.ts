import { Component } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AuthService } from './auth-service';
import { authGuard } from './auth.guard';

@Component({ standalone: true, template: 'Entrar' })
class LoginPage {}

@Component({ standalone: true, template: 'Perfil' })
class ProfilePage {}

describe('authGuard', () => {
  beforeEach(() => {
    localStorage.removeItem('token');
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        provideHttpClient(),
        provideRouter([
          { path: 'entrar', component: LoginPage },
          { path: 'perfil', component: ProfilePage, canActivate: [authGuard] }
        ])
      ]
    });
  });

  afterEach(() => localStorage.removeItem('token'));

  it('redirects unauthenticated users to login', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/perfil');

    expect(TestBed.inject(Router).url).toBe('/entrar');
  });

  it('allows authenticated users to access the profile', async () => {
    localStorage.setItem('token', 'valid-test-token');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/perfil', ProfilePage);

    expect(TestBed.inject(Router).url).toBe('/perfil');
  });
});
