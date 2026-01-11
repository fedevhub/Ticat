import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Role {
  id: number;
  roleName: string;     
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  private apiUrl = 'http://192.168.5.200:60776/api/Role';

  constructor(private http: HttpClient) {}

  getRoles(): Observable<Role[]> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({ 
      'Authorization': `Bearer ${token}` 
    });

    return this.http.get<any>(this.apiUrl, { headers }).pipe(
      map(res => res.data || res)
    );
  } 

  getRoleById(id: number): Observable<Role> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.get<Role>(`${this.apiUrl}/${id}`, { headers });
}


  updateRole(id: number, data: any) {
  const token = localStorage.getItem('token');

  return this.http.put(
    `${this.apiUrl}/${id}`,
    data,
    {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    }
  );
}

  deleteRole(id: number): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.delete(
      `${this.apiUrl}/${id}`,
      {
        headers,
        responseType: 'text'
      }
    );
  }
}
