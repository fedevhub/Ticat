import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs'

export interface Ticket {
  id: number;
  requestNo: string;
  eq: string;
  description: string;
  status: string;
  createdAt: string;
  updatedAt?: string;
}

export interface TicketDetail {
  id: number;
  requestNo: string;
  userId: number;
  equipmentId: number;
  equipment?: string | null;
  modelName?: string | null;
  latitude: number;
  longitude: number;
  description: string;
  capture?: string | null;
  status: string;
  agentId: number;
  details?: { idDetail: number; requestId: number; serviceId: number; service: string }[];
  user?: { fullName: string; emailAddress: string; companyName: string; telp: string } | null;
  createdate: string;
  createBy: number;
}

@Injectable({ providedIn: 'root' })
export class TicketService {

  private BASE_URL = 'http://192.168.5.200:60776/api/Request';

  constructor(private http: HttpClient) {}

  getTickets(limit: number = 1000) {
    const token = localStorage.getItem('token')!;
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<any[]>(
      `${this.BASE_URL}/row/${limit}`,
      { headers }
    );
  }

  getTicketDetail(id: number) {
  const token = localStorage.getItem('token')!;
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  const url = `${this.BASE_URL}/row/${id}`;

  console.log('TOKEN:', token);
  console.log('CALLING:', url);

  return this.http.get<any>(url, { headers });
}

}



