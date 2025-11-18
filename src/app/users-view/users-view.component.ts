import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface UserSummary {
  id: string;
  name: string;
  role: string;
  email: string;
}

@Component({
  selector: 'app-users-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users-view.component.html',
})
export class UsersViewComponent {
  searchTerm = '';
  roleFilter = 'All';

  pageSize = 8;
  currentPage = 1;

  users: UserSummary[] = [
    {
      id: 'USR-1001',
      name: 'Admin User',
      role: 'System Administrator',
      email: 'admin@example.com',
    },
    {
      id: 'USR-1002',
      name: 'Service Desk Lead',
      role: 'ITSM Lead',
      email: 'servicedesk.lead@example.com',
    },
    {
      id: 'USR-1003',
      name: 'Project Manager',
      role: 'Project Manager',
      email: 'pm@example.com',
    },
  ];

  get roles(): string[] {
    const unique = new Set(this.users.map((u) => u.role));
    return Array.from(unique.values()).sort();
  }

  get filteredUsers(): UserSummary[] {
    const term = this.searchTerm.toLowerCase().trim();
    const role = this.roleFilter;

    return this.users.filter((u) => {
      const matchesRole = role === 'All' || u.role === role;
      const haystack = `${u.id} ${u.name} ${u.email} ${u.role}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesRole && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredUsers.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedUsers(): UserSummary[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredUsers.slice(start, start + this.pageSize);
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

  onAddUser(): void {
    // Placeholder for future add-user behavior
    console.log('Add user clicked');
  }
}
