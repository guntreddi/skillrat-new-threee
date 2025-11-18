import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface EmployeeSummary {
  id: string;
  name: string;
  department: string;
  designation: string;
  reportingManager: string;
  employmentType: 'Full-time' | 'Contract' | 'Intern';
  email: string;
  dateOfHiring: string;
  location: string;
  lastLogin?: string;
  annualSalary?: number;
  bonusesCount?: number;
}

@Component({
  selector: 'app-employees-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employees-view.component.html',
})
export class EmployeesViewComponent {
  searchTerm = '';
  employmentFilter = 'All';
  designationFilter = 'All';

  pageSize = 8;
  currentPage = 1;

  selectedEmployee: EmployeeSummary | null = null;
  editableEmployee: EmployeeSummary | null = null;
  isEditingDetails = false;

  employees: EmployeeSummary[] = [
    {
      id: 'EMP-1001',
      name: 'Elena Voyage',
      department: 'IT Operations',
      designation: 'Engineering Manager',
      reportingManager: 'CTO',
      employmentType: 'Full-time',
      email: 'elena.voyage@example.com',
      dateOfHiring: '2023-06-04',
      location: 'Bangalore',
      lastLogin: '2025-01-10',
      annualSalary: 2400000,
      bonusesCount: 1,
    },
    {
      id: 'EMP-1002',
      name: 'Marcus Reid',
      department: 'Platform Team',
      designation: 'Senior Engineer',
      reportingManager: 'Elena Voyage',
      employmentType: 'Full-time',
      email: 'marcus.reid@example.com',
      dateOfHiring: '2022-04-15',
      location: 'Hyderabad',
      lastLogin: '2025-01-08',
      annualSalary: 1800000,
      bonusesCount: 2,
    },
    {
      id: 'EMP-1003',
      name: 'Aisha Patel',
      department: 'Customer Support',
      designation: 'Support Specialist',
      reportingManager: 'Marcus Reid',
      employmentType: 'Contract',
      email: 'aisha.patel@example.com',
      dateOfHiring: '2024-01-20',
      location: 'Pune',
      lastLogin: '2025-01-05',
      annualSalary: 900000,
      bonusesCount: 0,
    },
  ];

  get employmentTypes(): string[] {
    return ['All', 'Full-time', 'Contract', 'Intern'];
  }

  get designations(): string[] {
    const unique = new Set(this.employees.map((e) => e.designation));
    return ['All', ...Array.from(unique.values())];
  }

  get filteredEmployees(): EmployeeSummary[] {
    const term = this.searchTerm.toLowerCase().trim();
    const employment = this.employmentFilter;
    const designation = this.designationFilter;

    return this.employees.filter((e) => {
      const matchesEmployment =
        employment === 'All' || e.employmentType === employment;
      const matchesDesignation =
        designation === 'All' || e.designation === designation;

      const haystack = `${e.name} ${e.id}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);

      return matchesEmployment && matchesDesignation && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredEmployees.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedEmployees(): EmployeeSummary[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredEmployees.slice(start, start + this.pageSize);
  }

  selectEmployee(emp: EmployeeSummary): void {
    this.selectedEmployee = emp;
    this.editableEmployee = { ...emp };
    this.isEditingDetails = false;
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  startEdit(): void {
    if (!this.selectedEmployee) {
      return;
    }
    this.editableEmployee = { ...this.selectedEmployee };
    this.isEditingDetails = true;
  }

  saveDetails(): void {
    if (!this.selectedEmployee || !this.editableEmployee) {
      return;
    }

    this.employees = this.employees.map((e) =>
      e.id === this.selectedEmployee!.id ? { ...this.editableEmployee! } : e
    );

    const updated = this.employees.find(
      (e) => e.id === this.editableEmployee!.id
    );
    this.selectedEmployee = updated ? { ...updated } : null;
    this.isEditingDetails = false;
  }

  cancelEdit(): void {
    if (!this.selectedEmployee) {
      return;
    }
    this.editableEmployee = { ...this.selectedEmployee };
    this.isEditingDetails = false;
  }
}
