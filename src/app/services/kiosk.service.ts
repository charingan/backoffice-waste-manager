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
    let queryParams = new HttpParams();
    
    Object.keys(data).forEach((key) => {
      if (data[key] !== null) {
        queryParams = queryParams.append(key, data[key]);
      }
    });


    return this.http.post<any>(this.baseURL + '/KioskAssignment/assign' , {
      data: queryParams
    })
  }
}
