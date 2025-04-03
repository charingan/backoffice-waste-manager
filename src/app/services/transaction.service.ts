import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  constructor(private http: HttpClient) { }

  private baseURL = environment.baseURL;
  private controllerName = "Transaction/";

  getTransactionsByAgent(agentId) {
    return this.http.get<any>(this.baseURL + this.controllerName + "GetTodayTransactions?Id=" + agentId);
  }

  post(data) {
    return this.http.post(this.baseURL + this.controllerName, data);
  }

  getFilteredTrasaction(data:any): Observable<any>
  {
    return this.http.get<any>(this.baseURL + '/' + this.controllerName + 'filtered',data)
  }

  getTrashTypeCategoriesWithWeight(): Observable<any> 
  {
    return this.http.get<any>(this.baseURL + '/' + this.controllerName + 'GetTrashTypeCategoriesWithWeight')
  }
}