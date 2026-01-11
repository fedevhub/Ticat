import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://192.168.5.200:60776/api/General';

  constructor(private http: HttpClient) {}

  login(data: { emailAddress: string; password: string }) {
    return this.http.post<any>(`${this.apiUrl}/Login`, data)
      .pipe(
        tap(res => {
          console.log('LOGIN RESPONSE:', res);

          // simpan token
          if (res?.accessToken) {
            localStorage.setItem('token', res.accessToken);
          }

          // simpan data user juga kalau mau
          localStorage.setItem('user', JSON.stringify(res));
        })
      );
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    return token !== null && token !== '';
  }
}
