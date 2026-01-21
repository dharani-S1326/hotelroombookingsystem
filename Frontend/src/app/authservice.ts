import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import  {jwtDecode}  from 'jwt-decode';
import { BehaviorSubject, catchError, Observable, tap, throwError } from 'rxjs';

export interface AuthUser {
  id: number;
  name?: string;
  email: string;
  role: 'Admin' | 'Receptionist' | 'Customer';
  token: string;
  exp?: number;
}

interface RegisterPayload {
  name?: string;
  email: string;
  passwordHash: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class Authservice {
  private apiUrl = 'http://localhost:5000/api/Auth';
  private userSubject = new BehaviorSubject<AuthUser | null>(this.loadUserFromStorage());
  user$ = this.userSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  register(payload: RegisterPayload): Observable<any> {
  const roleValue = this.getRoleValue(payload.role);
  
  // Send the data directly without userDto wrapper
  const requestBody = {
    Name: payload.name,
    Email: payload.email,
    PasswordHash: payload.passwordHash,
    Role: roleValue
  };

  console.log('Sending to backend:', JSON.stringify(requestBody, null, 2));

  const headers = new HttpHeaders({
    'Content-Type': 'application/json'
  });

  return this.http.post(`${this.apiUrl}/register`, requestBody, { headers });
}

  private getRoleValue(role: string): number {
    switch(role) {
      case 'Admin': return 0;
      case 'Receptionist': return 1;
      default: return 2; // Customer
    }
  }


 
  login(email: string, password: string): Observable<{ token: string }> {
  const loginData = {
    Email: email,      // Capital E to match .NET LoginDto
    Password: password // Capital P to match .NET LoginDto
  };

  return this.http.post<{ token: string }>(`${this.apiUrl}/login`, loginData)
    .pipe(
      tap(res => {
        if (res?.token) {
          this.saveToken(res.token);
          const authUser = this.mapTokenToUser(res.token);
          this.userSubject.next(authUser);
        }
      }),
      catchError((error: any) => {
        console.error('Login error:', error);
        return throwError(() => error);
      })
    );
}

  saveToken(token: string) {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('token', token);
    }
  }

  private loadUserFromStorage(): AuthUser | null {
    if (!isPlatformBrowser(this.platformId)) return null;

    const token = localStorage.getItem('token');
    if (!token) return null;

    return this.mapTokenToUser(token);
  }

  private mapTokenToUser(token: string): AuthUser | null {
    try {
      const decoded: any = jwtDecode(token);
      if (decoded.exp && decoded.exp * 1000 < Date.now()) {
        this.logout();
        return null;
      }
      return {
        id: Number(decoded.nameid ?? decoded.sub ?? 0),
        name: decoded.unique_name ?? decoded.name ?? '',
        email: decoded.email ?? '',
        role: (decoded.role ?? decoded.Role ?? 'Customer') as any,
        token,
        exp: decoded.exp
      };
    } catch {
      return null;
    }
  }

  getToken(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    return localStorage.getItem('token');
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
      this.userSubject.next(null); 
      this.router.navigate(['/login']);
    }
  }

  isLoggedIn(): boolean {
    return !!this.userSubject.value?.token;
  }

  getUserRole(): string | null {
    return this.userSubject.value?.role ?? null;
  }

  getUserId(): number | null {
    return this.userSubject.value?.id ?? null;
  }

  getUsername(): string | null {
    return this.userSubject.value?.name ?? null;
  }

  getUserEmail(): string | null {
    return this.userSubject.value?.email ?? null;
  }
}