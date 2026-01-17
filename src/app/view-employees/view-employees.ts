import { Component, inject, signal } from '@angular/core';
import { EmployeeModel } from '../model/employeeModel';
import { ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../services/employee-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-employees',
  imports: [CommonModule],
  templateUrl: './view-employees.html',
  styleUrl: './view-employees.css',
})
export class ViewEmployees {
  viewEmployee = signal<EmployeeModel | null>(null);
  private route = inject(ActivatedRoute);
  private empService = inject(EmployeeService);
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('id', id);
    this.empService.getEmployeeById(id).subscribe({
      next: (data) => {
        this.viewEmployee.set(data);
        console.log(data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
