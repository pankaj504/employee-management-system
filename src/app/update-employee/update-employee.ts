import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../services/employee-service';
import { EmployeeModel } from '../model/employeeModel';

@Component({
  selector: 'app-update-employee',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './update-employee.html',
  styleUrl: './update-employee.css',
})
export class UpdateEmployee {
  private empService = inject(EmployeeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  employeeId!: number;

  employeeForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    age: [null as number | null, [Validators.required, Validators.min(18)]],
    city: ['', Validators.required],
    state: ['', Validators.required],
    joinAt: ['', Validators.required],
    salary: [null as number | null, [Validators.required, Validators.min(1000)]],
  });

  ngOnInit(): void {
    this.employeeId = Number(this.route.snapshot.params['id']);
    // console.log('id is', this.employeeId);

    this.empService.getEmployeeById(this.employeeId).subscribe({
      next: (employee) => {
        const joinDate = new Date(employee.joinAt);
        const formattedDate = joinDate.toISOString().split('T')[0];

        this.employeeForm.patchValue({
          firstName: employee.firstName,
          lastName: employee.lastName,
          age: employee.age,
          city: employee.city,
          state: employee.state,
          joinAt: formattedDate,
          salary: employee.salary,
        });
      },
      error: (err) => console.error('Error loading employee:', err),
    });
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const employee: EmployeeModel = {
      id: this.employeeId,
      firstName: this.employeeForm.value.firstName!,
      lastName: this.employeeForm.value.lastName!,
      age: this.employeeForm.value.age!,
      city: this.employeeForm.value.city!,
      state: this.employeeForm.value.state!,
      joinAt: new Date(this.employeeForm.value.joinAt!),
      salary: Number(this.employeeForm.value.salary),
    };

    this.empService.updateEmployees(this.employeeId, employee).subscribe({
      next: () => this.router.navigate(['/get-all-employees']),
      error: (err) => console.error('Error updating employee:', err),
    });
  }
}
