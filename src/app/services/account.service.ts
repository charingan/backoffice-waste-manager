import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { BehaviorSubject, Observable, ReplaySubject } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AccountService
{

  baseURL = environment.baseURL;
  controllerName = "Auth";

  constructor(private http: HttpClient) { }

  private currentUserSource = new ReplaySubject<any | null>(1);
  currentUser$ = this.currentUserSource.asObservable();

  login(model: any)
  {
    return this.http.post(this.baseURL + "/" + this.controllerName + "/Login", model)
      .pipe(
        map((response: any) =>
          {
            const user = response;

            if (user)
            {
              sessionStorage.setItem('user', JSON.stringify(user));
              this.currentUserSource.next(user);
            }
          }
        )
      );
  }
  
  setCurrentUser(user)
  {
    this.currentUserSource.next(user);
  }
  logout()
  {
    sessionStorage.removeItem('user');
    this.currentUserSource.next(null);
  }
}
