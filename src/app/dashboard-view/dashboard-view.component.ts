import { Component } from '@angular/core';
import { KpiCardComponent } from '../kpi-card/kpi-card.component';

@Component({
  selector: 'app-dashboard-view',
  standalone: true,
  imports: [KpiCardComponent],
  templateUrl: './dashboard-view.component.html'
})
export class DashboardViewComponent {}
