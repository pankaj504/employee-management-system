import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../services/employee-service';
import { EmployeeModel } from '../model/employeeModel';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-employee',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee {
  private fb = inject(FormBuilder);
  private empService = inject(EmployeeService);
  private router = inject(Router);
  employeeAddForm = this.fb.group({
    id: [null],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    age: [null, [Validators.required, Validators.min(18)]],
    city: ['', Validators.required],
    state: ['', Validators.required],
    joinAt: ['', Validators.required],
    salary: [null, [Validators.required, Validators.min(1000)]],
  });

  insertEmployee() {
    if (this.employeeAddForm.invalid) {
      this.employeeAddForm.markAllAsTouched();
      return;
    }

    const formValue = this.employeeAddForm.value;

    const employee: EmployeeModel = {
      id: formValue.id ?? 0,
      firstName: formValue.firstName!,
      lastName: formValue.lastName!,
      age: formValue.age!, // safe after validation
      city: formValue.city!,
      state: formValue.state!,
      joinAt: new Date(formValue.joinAt!),
      salary: Number(formValue.salary!),
    };

    this.empService.addEmployees(employee).subscribe({
      next: (data) => console.log('Saved:', data),
      error: (err) => console.error(err),
      complete: () => this.goToEmployeeList(),
    });
  }

  goToEmployeeList() {
    this.router.navigate(['/get-all-employees']);
  }
  onSubmit() {
    this.insertEmployee();
    console.log(this.employeeAddForm.value);
  }
}
