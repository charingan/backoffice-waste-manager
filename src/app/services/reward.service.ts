import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RewardService {

  private http = inject(HttpClient)
  private apiUrl = environment.baseURL
  private controllerName = "Reward"

  constructor() { }


  getAllRewards(): Observable<any>
  {
    return this.http.get<any>(this.apiUrl + "/" + this.controllerName)
  }

  addReward(data): Observable<any>
  {
    return this.http.post<any>(this.apiUrl + "/" + this.controllerName , data)
  }

  updateReward(data): Observable<any>
  {
    return this.http.put<any>(this.apiUrl + "/" + this.controllerName , data)
  }

  deleteReward(rewardId): Observable<any>
  {
    return this.http.delete<any>(this.apiUrl + "/" + this.controllerName + "/" + rewardId)
  }


  addProductCategory(productName): Observable<any>
  {
    let queryParams = new HttpParams();

    Object.keys(productName).forEach((key) => {
      if (productName[key] !== null) {
        queryParams = queryParams.append(key, productName[key]);
      }
    });


    return this.http.post<any>(this.apiUrl + "/" + "ProductCategory" , {}  ,{
      params : queryParams
    })
  }
}
