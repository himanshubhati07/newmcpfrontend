import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, of, tap } from 'rxjs';
import { demoUsers } from '../data/mock-data';
import { Role, User } from '../types';
@Injectable({ providedIn: 'root' })
export class AuthService {
 readonly USE_MOCK = true;
 constructor(private http: HttpClient) {}
 getUsers(): User[] { const saved = JSON.parse(localStorage.getItem('app_users') || '[]') as User[]; return [...demoUsers, ...saved]; }
 private localLogin(email: string, password: string): boolean { const user = this.getUsers().find(u => (u.email === email || u.name.toLowerCase() === email.toLowerCase()) && u.password === password); if (!user) return false; localStorage.setItem('auth_token', JSON.stringify({ email: user.email, role: user.role, name: user.name })); return true; }
 login(email: string, password: string): Observable<boolean> { if (this.USE_MOCK) return of(this.localLogin(email, password)); return this.http.post<{email:string;role:Role;name:string}>('/api/v1/auth/login', {email,password}).pipe(tap(res => localStorage.setItem('auth_token', JSON.stringify(res))), map(() => true)); }
 private localSignup(name:string,email:string,password:string): User | null { if (this.getUsers().some(u => u.email === email)) return null; const user: User = {id: crypto.randomUUID(),name,email,password,role:'user'}; const users = JSON.parse(localStorage.getItem('app_users') || '[]') as User[]; users.push(user); localStorage.setItem('app_users',JSON.stringify(users)); localStorage.setItem('auth_token',JSON.stringify({email,role:user.role,name})); return user; }
 signup(name:string,email:string,password:string): Observable<User | null> { if(this.USE_MOCK) return of(this.localSignup(name,email,password)); return this.http.post<User>('/api/v1/auth/signup',{name,email,password}).pipe(tap(res => localStorage.setItem('auth_token',JSON.stringify({email:res.email,role:res.role,name:res.name})))); }
 logout(): void { localStorage.removeItem('auth_token'); }
 isAuthenticated(): boolean { return !!localStorage.getItem('auth_token'); }
 currentUser(): {email:string; role:Role; name:string} | null { const raw=localStorage.getItem('auth_token'); return raw ? JSON.parse(raw) : null; }
 currentRole(): Role | null { return this.currentUser()?.role ?? null; }
}
