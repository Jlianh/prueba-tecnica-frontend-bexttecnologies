import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DepartamentService {
  
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getDepartaments() {
    return this.http.get<any>(
      `${this.apiUrl}/Departament`
    );
  }
  getDepartament(id: number) {
    return this.http.get<any>(
      `${this.apiUrl}/Departament/${id}`
    );
  }

  createDepartament(departament: { name: string; countryId: number }) {
    return this.http.post<{ id: number; name: string; countryId: number }>(
      `${this.apiUrl}/Departament`,
      departament
    );
  }

  editDepartament(id: number, departament: { id: number; name: string; countryId: number }) {
    return this.http.put<{ id: number; name: string; countryId: number }>(
      `${this.apiUrl}/Departament/${id}`,
      departament
    );
  }

  deleteDepartament(id: number) {
    return this.http.delete<any>(`${this.apiUrl}/Departament/${id}`);
  }

}
