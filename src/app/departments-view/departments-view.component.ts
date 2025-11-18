import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface DepartmentSummary {
  code: string;
  name: string;
  head: string;
}

@Component({
  selector: 'app-departments-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './departments-view.component.html',
})
export class DepartmentsViewComponent {
  searchTerm = '';

  pageSize = 8;
  currentPage = 1;

  departments: DepartmentSummary[] = [
    { code: 'DEP-001', name: 'Information Technology', head: 'Ananya Rao' },
    { code: 'DEP-002', name: 'Human Resources', head: 'Rahul Sharma' },
    { code: 'DEP-003', name: 'Finance', head: 'Priya Verma' },
  ];

  get filteredDepartments(): DepartmentSummary[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      return this.departments;
    }
    return this.departments.filter((d) => {
      const haystack = `${d.code} ${d.name} ${d.head}`.toLowerCase();
      return haystack.includes(term);
    });
  }

  get totalPages(): number {
    const total = this.filteredDepartments.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedDepartments(): DepartmentSummary[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredDepartments.slice(start, start + this.pageSize);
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

  onAddDepartment(): void {
    // Placeholder for future add-department behavior
    console.log('Add department clicked');
  }
}
