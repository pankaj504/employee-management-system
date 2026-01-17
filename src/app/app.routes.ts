import { Routes } from '@angular/router';
import { GetAllEmployees } from './get-all-employees/get-all-employees';
import { AddEmployee } from './add-employee/add-employee';
import { ViewEmployees } from './view-employees/view-employees';
import { UpdateEmployee } from './update-employee/update-employee';

export const routes: Routes = [
  { path: 'get-all-employees', component: GetAllEmployees },
  { path: '', redirectTo: 'get-all-employees', pathMatch: 'full' },
  { path: 'add-employees', component: AddEmployee },
  { path: 'update-employee/:id', component: UpdateEmployee },
  { path: 'view-employees/:id', component: ViewEmployees },
];
