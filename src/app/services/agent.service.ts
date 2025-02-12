import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AgentService {

  private baseURL = environment.baseURL;
  private controllerName = "agent";

  private http = inject(HttpClient)

  constructor() { }

  getAgents(): Observable<any>
  {
    return this.http.get<any>(this.baseURL + this.controllerName)
  }

  createAgent(agent:any): Observable<any>
  {
    return this.http.post<any>(this.baseURL + this.controllerName , agent)
  }

  deleteAgent(agent:any): Observable<any>
  {
    return this.http.delete<any>(this.baseURL + this.controllerName , agent)
  }

  updateAgent(agent:any): Observable<any>
  {
    return this.http.put<any>(this.baseURL + this.controllerName , agent)
  }
}
