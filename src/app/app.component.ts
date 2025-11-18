import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { HeaderComponent } from './header/header.component';
import { DashboardViewComponent } from './dashboard-view/dashboard-view.component';
import { ProjectsViewComponent } from './projects-view/projects-view.component';
import { HolidayCalendarsViewComponent } from './holiday-calendars-view/holiday-calendars-view.component';
import { ItsmViewComponent } from './itsm-view/itsm-view.component';
import { SkillmindViewComponent } from './skillmind-view/skillmind-view.component';
import { WbsViewComponent } from './wbs-view/wbs-view.component';
import { UsersViewComponent } from './users-view/users-view.component';
import { DepartmentsViewComponent } from './departments-view/departments-view.component';
import { EmployeesViewComponent } from './employees-view/employees-view.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    SidebarComponent,
    HeaderComponent,
    DashboardViewComponent,
    ProjectsViewComponent,
    EmployeesViewComponent,
    ItsmViewComponent,
    SkillmindViewComponent,
    WbsViewComponent,
    UsersViewComponent,
    DepartmentsViewComponent,
    HolidayCalendarsViewComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'skillrat';
}
