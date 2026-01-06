import { Component } from '@angular/core';
import { DataTableComponent } from '../data-table/data-table.component';
import { UsersboardComponent } from '../usersboard/usersboard.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DataTableComponent, UsersboardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {}
