import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Equipment {
  id: number;
  equipment: string | number; 
  modelName: string;
  description: string;
  location: string;
}

@Injectable({
  providedIn: 'root'
})
export class EquipmentService {

  private apiUrl = 'http://192.168.5.200:60776/api/Equipment';

  constructor(private http: HttpClient) {}

  getEquipment(): Observable<Equipment[]> {
    const token = localStorage.getItem('token');

    if (!token) {
      throw new Error('Token tidak ditemukan. Silahkan login dulu.');
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<any>(this.apiUrl, { headers }).pipe(
      map(res => {
        if (Array.isArray(res)) return res;

        if (res.data && Array.isArray(res.data)) return res.data;

        if (res.result && Array.isArray(res.result)) return res.result;

        const arrayKeys = Object.keys(res).filter(k => Array.isArray(res[k]));
        if (arrayKeys.length > 0) return res[arrayKeys[0]];

        console.warn('Format response API tidak dikenali, kembalikan array kosong:', res);
        return [];
      })
    );
  }

  deleteEquipment(id: number): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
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
