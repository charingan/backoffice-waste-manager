import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AgentService {

  private baseURL = environment.baseURL;
  private controllerName = "Auth/";

  private http = inject(HttpClient)

  constructor() { }

  getAgents(params): Observable<any>
  {
    let queryParams = new HttpParams();
    
        Object.keys(params).forEach((key) => {
          if (params[key] !== null) {
            queryParams = queryParams.append(key, params[key]);
          }
        });
    return this.http.get<any>(this.baseURL + '/Agent' , {
      params : queryParams
    })
  }

  getAgentById(id:any): Observable<any>
  {
    return this.http.get<any>(this.baseURL + this.controllerName , id)
  }

  createAgent(agent:any): Observable<any>
  {
    return this.http.post<any>(this.baseURL + '/' + this.controllerName + 'registerAgent'  , agent)
  }

  deleteAgent(agentId:any): Observable<any>
  {
    return this.http.delete<any>(this.baseURL + this.controllerName , agentId)
  }

  updateAgent(agentId:any): Observable<any>
  {
    return this.http.put<any>(this.baseURL + this.controllerName , agentId)
  }
}
