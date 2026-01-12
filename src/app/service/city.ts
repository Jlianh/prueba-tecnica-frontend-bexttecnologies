import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CityService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getCities() {
    return this.http.get<any>(
      `${this.apiUrl}/City`
    );

  }
  getCity(id: number) {
    return this.http.get<any>(
      `${this.apiUrl}/City/${id}`
    );
  }
  createCity(city: { name: string; departamentId: number }) {
    return this.http.post<{ id: number; name: string; departamentId: number }>(
      `${this.apiUrl}/City`,
      city
    );
  }
  editCity(id: number, city: { name: string; departamentId: number }) {
    return this.http.put<{ id: number; name: string; departamentId: number }>(
      `${this.apiUrl}/City/${id}`,
      city
    );
  }
  deleteCity(id: number) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/City/${id}`);
  }
}
