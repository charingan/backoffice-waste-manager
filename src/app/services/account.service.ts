import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AccountService
{

  baseURL = environment.baseURL;
  controllerName = "Auth";

  constructor(private http: HttpClient) { }

  private currentUserSource = new BehaviorSubject<string | null>(this.getUser());
  currentUser$ = this.currentUserSource.asObservable();

  login(credentials: { phoneNumber: string; password: string })
  {
    return this.http.post(this.baseURL + "/" + this.controllerName + "/login-agent/BackOffice", credentials)
      .pipe(
        tap((response: any) =>
          {
            this.setUser(response)
          }
        )
      );
  }

  setUser(user:string): void
  {
    sessionStorage.setItem('user', JSON.stringify(user));
    this.currentUserSource.next(user);
  }


  getUser(): string | null {
    return localStorage.getItem('user');
  }
  

  logout(): void
  {
    sessionStorage.removeItem('user');
    this.currentUserSource.next(null);
  }

  changePassword(data): Observable<any>
  {
    return this.http.post<any>(this.baseURL + '/' + this.controllerName + '/change-password' , data)
  }

  resetPassword(data): Observable<any>
  {
    return this.http.post<any>(this.baseURL + '/' + this.controllerName + '/reset-password' , data)
  }
}
