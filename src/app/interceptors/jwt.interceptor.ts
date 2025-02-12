import { inject, Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable, take } from 'rxjs';
import { AccountService } from '../services/account.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor
{
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>>
  {

    console.log(request);
    
    const accountService = inject(AccountService);
    let currentUser: any;

    accountService.currentUser$.pipe(take(1)).subscribe(res => currentUser = res);
    if (currentUser)
    {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${currentUser.accessToken}`,
        }
      });
    }

    return next.handle(request);
  }
}