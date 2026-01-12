import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  
  private apiUrl = environment.apiUrl;

  private flagsUrl = environment.flagsUrl;

  constructor(private http: HttpClient) {}

  getCountries() {
    return this.http.get<any>(
      `${this.apiUrl}/Country`
    );
  }

  getCountryFlag(name: string){
    const url = `${this.flagsUrl}/${encodeURIComponent(name)}?_=${Date.now()}`;
    return this.http.get<any>(url, {
    headers: {
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache'
      }
    });
  }

  getCountry(id: number) {
    return this.http.get<any>(
      `${this.apiUrl}/Country/${id}`
    );
  }
  createCountry(country: { name: string, flag: string }) {
    return this.http.post<{ name: string, flag: string }>(
      `${this.apiUrl}/Country`,
      country
    );
  } 

  editCountry(id: number, country: { name: string, flag: string }) {
    return this.http.put<{ id: number; name: string, flag: string }>(
      `${this.apiUrl}/Country/${id}`,
      country
    );
  }
  deleteCountry(id: number) {
    return this.http.delete<any>(`${this.apiUrl}/Country/${id}`);
  }
}