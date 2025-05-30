import { HttpClient } from '@angular/common/http';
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
}
