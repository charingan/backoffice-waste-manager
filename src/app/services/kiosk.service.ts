import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class KioskService {

  private http = inject(HttpClient)
  
  private baseURL = environment.baseURL;
  private controllerName = "Kiosk/";

  constructor() { }


  getKiosks(): Observable<any>
  {
    return this.http.get<any>(this.baseURL + '/' + this.controllerName)
  }

  postKiosk(data:any): Observable<any>
  {
    return this.http.post<any>(this.baseURL + '/' + this.controllerName , data)
  }

  assignKioskToAgent(data)
  {
    return this.http.post<any>(this.baseURL + '/KioskAssignment/assign' , data)
  }

  unassignKiosk(data): Observable<any>
  {
    return this.http.put(this.baseURL + '/KioskAssignment/unassign-agent' , data)
  }

  deleteKiosk(id): Observable<any>
  {
    return this.http.delete<any>(this.baseURL + '/' + this.controllerName + id)
  }

  updateKiosk(data): Observable<any>
  {
    return this.http.put(this.baseURL + '/' + this.controllerName , data)
  }
}
