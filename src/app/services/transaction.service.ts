import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { DATE_PIPE_DEFAULT_OPTIONS } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  constructor(private http: HttpClient) { }

  private baseURL = environment.baseURL;
  private controllerName = "Transaction/";

  getTransactionsWithTrashTypeCategoryWithWeight(params) {

    let queryParams = new HttpParams();

    Object.keys(params).forEach((key) => {
      if (params[key] !== null) {
        queryParams = queryParams.append(key, params[key]);
      }
    });


    return this.http.get<any>(this.baseURL + '/' + this.controllerName + "GetTrashTypeCategoriesWithWeight",{
      params: queryParams
    });
  }

  post(data) {
    return this.http.post(this.baseURL + this.controllerName, data);
  }

  getCountOfDeposits(params)
  {
    let queryParams = new HttpParams();

    Object.keys(params).forEach((key) => {
      if (params[key] !== null) {
        queryParams = queryParams.append(key, params[key]);
      }
    });


    return this.http.get<any>(this.baseURL + '/' + this.controllerName + 'count-by-agent' , {
      params:queryParams
    })
  }

  getFilteredTrasaction(data:any): Observable<any>
  {
    return this.http.get<any>(this.baseURL + '/' + this.controllerName + 'filtered',data)
  }

  getInvalidTransaction(params): Observable<any>
  {
    let queryParams = new HttpParams();

    Object.keys(params).forEach((key) => {
      if (params[key] !== null) {
        queryParams = queryParams.append(key, params[key]);
      }
    });


    return this.http.get<any>(this.baseURL + '/' + this.controllerName + 'invalid-transactions-count',{
      params : queryParams
    })
  }
}