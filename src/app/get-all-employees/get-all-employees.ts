import { Component, inject, signal } from '@angular/core';
import { EmployeeModel } from '../model/employeeModel';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../services/employee-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-get-all-employees',
  imports: [CommonModule],
  templateUrl: './get-all-employees.html',
  styleUrl: './get-all-employees.css',
})
export class GetAllEmployees {
  employee = signal<EmployeeModel[]>([]);
  private router = inject(Router);
  private empService = inject(EmployeeService);
  ngOnInit() {
    this.loadAllEmployees();
  }
  loadAllEmployees() {
    this.empService.getEmployeeList().subscribe({
      next: (data) => {
        this.employee.set(data);
        // console.log(data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  viewEmployee(id: Number) {
    // console.log('id', id);
    this.router.navigate(['/view-employees', id]);
  }
  editEmployee(id: Number) {
    this.router.navigate(['/update-employee', id]);
  }

  removeEmployee(id: Number) {
    console.log('deleted', id);

    this.empService.deleteEmployeeById(id).subscribe({
      next: (data) => {
        this.loadAllEmployees();
        console.log('deleted', data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
