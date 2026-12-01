import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth-service';
import { API_URL } from './api';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();
  const url = new URL(req.url, 'http://localhost');
  const apiOrigin = new URL(API_URL).origin;
  const ehNossaApi = url.origin === apiOrigin;
  const ehLogin = url.pathname === '/auth/login';

  if (!token || !ehNossaApi || ehLogin) {
    return next(req);
  }

  const comToken = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });
  return next(comToken);
};
