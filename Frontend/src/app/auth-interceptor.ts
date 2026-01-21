import { Authservice } from './authservice';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';


export const AuthInterceptor :  HttpInterceptorFn = (req, next) => {
  const auth = inject(Authservice);
  const token = auth.getToken();
 
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
  return next(req);
};
