import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login';
import { DashboardComponent } from './layout/dashboard/dashboard';

import { UserComponent } from './pages/user/user';
import { RoleListComponent } from './pages/role/role';
import { EquipmentComponent } from './pages/equipment/equipment';
import { TicketListComponent } from './pages/ticket/ticket';       // diperbaiki
import { TicketDetailComponent } from './pages/ticket-detail/ticket-detail';  
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: 'home', component: Home, data: { title: 'Dashboard' } },
      { path: 'user', component: UserComponent, data: { title: 'User Management' } },
      { path: 'role', component: RoleListComponent, data: { title: 'Role' } },
      { path: 'equipment', component: EquipmentComponent, data: { title: 'Equipment' } },
      { path: 'ticket', component: TicketListComponent, data: { title: 'Ticket' } },
      { path: 'ticket/:id', component: TicketDetailComponent, data: { title: 'Ticket Detail' } },
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
