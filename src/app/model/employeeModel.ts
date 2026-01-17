export interface EmployeeModel {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  city: string;
  state: string;
  joinAt: Date; // or Date, but be consistent
  salary: number;
}
