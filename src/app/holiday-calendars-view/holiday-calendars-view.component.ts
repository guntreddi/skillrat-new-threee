import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface HolidayCalendarSummary {
  code: string;
  city: string;
  projectName: string;
  numberOfHolidays: number;
}

@Component({
  selector: 'app-holiday-calendars-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './holiday-calendars-view.component.html',
})
export class HolidayCalendarsViewComponent {
  searchTerm = '';
  cityFilter = 'All';

  pageSize = 8;
  currentPage = 1;

  calendars: HolidayCalendarSummary[] = [
    {
      code: 'CAL-001',
      city: 'Bangalore',
      projectName: 'Project Phoenix',
      numberOfHolidays: 12,
    },
    {
      code: 'CAL-002',
      city: 'Hyderabad',
      projectName: 'Project Orion',
      numberOfHolidays: 10,
    },
    {
      code: 'CAL-003',
      city: 'Pune',
      projectName: 'Internal Initiatives',
      numberOfHolidays: 15,
    },
  ];

  get cities(): string[] {
    const unique = new Set(this.calendars.map((c) => c.city));
    return Array.from(unique.values()).sort();
  }

  get filteredCalendars(): HolidayCalendarSummary[] {
    const term = this.searchTerm.toLowerCase().trim();
    const city = this.cityFilter;

    return this.calendars.filter((c) => {
      const matchesCity = city === 'All' || c.city === city;
      const haystack = `${c.code} ${c.city} ${c.projectName}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesCity && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredCalendars.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedCalendars(): HolidayCalendarSummary[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredCalendars.slice(start, start + this.pageSize);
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

  onAddCalendar(): void {
    // Placeholder for future add-calendar behavior
    console.log('Add calendar clicked');
  }
}
