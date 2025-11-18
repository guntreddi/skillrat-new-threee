import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ProjectDetails,
  ProjectDetailsComponent,
  WbsItem,
} from '../project-details/project-details.component';

interface ProjectSummary {
  code: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  type: 'Implementation' | 'Maintenance' | 'Internal';
}

@Component({
  selector: 'app-projects-view',
  standalone: true,
  imports: [CommonModule, FormsModule, ProjectDetailsComponent],
  templateUrl: './projects-view.component.html',
})
export class ProjectsViewComponent {
  selectedProject: ProjectDetails | null = null;
  wbsList: WbsItem[] = [];

  searchTerm = '';
  typeFilter = 'All';

  pageSize = 8;
  currentPage = 1;

  projects: ProjectSummary[] = [
    {
      code: 'PRJ-001',
      name: 'Customer Portal Rollout',
      description: 'External customer experience',
      startDate: '2025-01-15',
      endDate: '2025-06-30',
      type: 'Implementation',
    },
    {
      code: 'PRJ-002',
      name: 'Core Platform Upgrades',
      description: 'Quarterly maintenance window',
      startDate: '2025-03-01',
      endDate: '2025-03-31',
      type: 'Maintenance',
    },
    {
      code: 'PRJ-003',
      name: 'Incident Analytics Dashboard',
      description: 'Internal ITSM reporting',
      startDate: '2025-02-10',
      endDate: '2025-05-15',
      type: 'Internal',
    },
  ];

  private mockProject: ProjectDetails = {
    code: 'PRJ-1001',
    name: 'Service Portal Redesign',
    status: 'In progress',
    priority: 'High',
    startDate: '2025-01-15',
    endDate: '2025-06-30',
    description: 'Customer-facing ITSM experience redesign.',
    assignedUsers: 3,
  };

  private mockWbs: WbsItem[] = [
    {
      code: 'PRJ-1001-BE',
      validFrom: '2025-01-15',
      validTo: '2025-04-30',
      scope: 'Backend',
      assignedEmployees: 4,
    },
    {
      code: 'PRJ-1001-FE',
      validFrom: '2025-02-01',
      validTo: '2025-05-31',
      scope: 'Frontend',
      assignedEmployees: 2,
    },
    {
      code: 'PRJ-1001-QA',
      validFrom: '2025-03-01',
      validTo: '2025-06-30',
      scope: 'QA',
      assignedEmployees: 0,
    },
  ];

  get projectTypes(): string[] {
    return ['All', 'Implementation', 'Maintenance', 'Internal'];
  }

  get filteredProjects(): ProjectSummary[] {
    const term = this.searchTerm.toLowerCase().trim();
    const type = this.typeFilter;

    return this.projects.filter((p) => {
      const matchesType = type === 'All' || p.type === type;
      const haystack = `${p.code} ${p.name}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesType && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredProjects.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedProjects(): ProjectSummary[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredProjects.slice(start, start + this.pageSize);
  }

  viewDetails(projectCode: string): void {
    // For now, always load mock data for PRJ-1001
    if (projectCode === 'PRJ-1001') {
      this.selectedProject = this.mockProject;
      this.wbsList = [...this.mockWbs];
    } else {
      // Simple placeholder: same mock data, different code/name could be added later
      this.selectedProject = {
        ...this.mockProject,
        code: projectCode,
      };
      this.wbsList = [...this.mockWbs];
    }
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

  onDeleteProject(): void {
    if (!this.selectedProject) {
      return;
    }

    if (this.selectedProject.assignedUsers === 0) {
      // In a real app, call API then update list; for now just clear selection
      this.selectedProject = null;
      this.wbsList = [];
    }
  }

  onDeleteWbs(item: WbsItem): void {
    if (item.assignedEmployees === 0) {
      this.wbsList = this.wbsList.filter((w) => w.code !== item.code);
    }
  }
}
