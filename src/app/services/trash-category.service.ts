import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrashCategoryService {

  constructor(private http: HttpClient) { }


  private baseURL = environment.baseURL;
  private controllerName = "TrashTypeGategorie/";

  getCategories(): Observable<any>
  {
    return this.http.get<any>(this.baseURL + '/' + this.controllerName + 'categories-with-trash-types')
  }

  postCategory(name:any): Observable<any>
  {
    return this.http.post<any>(this.baseURL + '/' + this.controllerName, name)
  }

  deleteCategory(id): Observable<any>
  {
    return this.http.delete<any>(this.baseURL + '/' + this.controllerName + id)
  }

  updateCategory(data): Observable<any>
  {
    return this.http.put<any>(this.baseURL + '/' + this.controllerName , data)
  }

}
