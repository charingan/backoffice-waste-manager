import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TrashTypeService {

  constructor(private http: HttpClient) { }

  private baseURL = environment.baseURL;
  private controllerName = "TrashType/";

  getAll() {
    return this.http.get<any>(this.baseURL + '/' + this.controllerName + "with-prices");
  }

  postTrashType(trashType:any): Observable<any>
  {
    return this.http.post<any>(this.baseURL + '/' + this.controllerName, trashType)
  }

  postPriceForTrashType(trashPrice): Observable<any>
  {
    return this.http.post<any>(this.baseURL +  '/' + 'PriceTrash' , trashPrice)
  }

  deleteTrashType(id): Observable<any>
  {
    return this.http.delete<any>(this.baseURL + '/' + this.controllerName + id)
  }

  updateTrashType(data): Observable<any>
  {
    return this.http.put<any>(this.baseURL + '/' + this.controllerName , data)
  }
}