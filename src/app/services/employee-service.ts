import { UpdateEmployee } from './../update-employee/update-employee';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { EmployeeModel } from '../model/employeeModel';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private baseUrl = 'http://localhost:8080/get-all-employees';
  private postUrl = 'http://localhost:8080/create-employee';
  private viewUrl = 'http://localhost:8080/get-employee';
  private deleteUrl = 'http://localhost:8080/delete-employee';
  private updateUrl = 'http://localhost:8080/update-employee';

  private httpClient = inject(HttpClient);
  getEmployeeList(): Observable<EmployeeModel[]> {
    return this.httpClient.get<EmployeeModel[]>(`${this.baseUrl}`);
  }

  addEmployees(employee: EmployeeModel): Observable<object> {
    return this.httpClient.post<object>(`${this.postUrl}`, employee);
  }

  getEmployeeById(id: Number) {
    return this.httpClient.get<EmployeeModel>(`${this.viewUrl}/${id}`);
  }

  updateEmployees(id: Number, employee: EmployeeModel): Observable<EmployeeModel> {
    return this.httpClient.put<EmployeeModel>(`${this.updateUrl}/${id}`, employee);
  }

  deleteEmployeeById(id: Number): Observable<EmployeeModel> {
    return this.httpClient.delete<EmployeeModel>(`${this.deleteUrl}/${id}`);
  }
}
