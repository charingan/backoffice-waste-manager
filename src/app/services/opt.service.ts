import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OtpService {
  constructor(private http: HttpClient) {}

  private baseURL = environment.baseURL;
  private controllerName = 'Otp/';

  send(data) {
    return this.http.post(this.baseURL + this.controllerName + 'send', data);
  }
  
  verify(data) {
    return this.http.post(this.baseURL + this.controllerName + 'verify', data);
  }
}
