import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CitizenService {
  constructor(private http: HttpClient) {}

  private baseURL = environment.baseURL;
  private controllerName = 'Citizen/';

  search(params): Observable<any> {
    let queryParams = new HttpParams();

    Object.keys(params).forEach((key) => {
      if (params[key] !== null) {
        queryParams = queryParams.append(key, params[key]);
      }
    });

    return this.http.get(this.baseURL + this.controllerName + 'search', {
      params: queryParams,
    });
  }

  getCitizens(params): Observable<any>
  {
    let queryParams = new HttpParams();

    Object.keys(params).forEach((key) => {
      if (params[key] !== null) {
        queryParams = queryParams.append(key, params[key]);
      }
    });

    console.log("queryParams : ",queryParams);
    

    return this.http.get(this.baseURL + '/' + this.controllerName + 'summaries' , {
      params : queryParams
    })
  }
}
