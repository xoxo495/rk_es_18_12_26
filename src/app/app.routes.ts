import { Routes } from '@angular/router';
import { Register } from './components/auth/register/register';
import { Login } from './components/auth/login/login';
import { authGuard } from './guards/auth';
// user
import { Catalog } from './components/user/catalog/catalog';
// admin
import { Dashboard } from './components/admin/dashboard/dashboard';
// seller
import { DashboardSeller } from './components/seller/dashboard/dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  {
    path: 'catalog', component: Catalog,
    canActivate: [authGuard],
    children: [
      // user bro!
    ]
  },
  {
    path: 'admin/dashboard', component: Dashboard,
    canActivate: [authGuard],
    children: [
      // admin bro!
    ]
  },
  {
    path: 'seller/dashboard', component: DashboardSeller,
    canActivate: [authGuard],
    children: [
      // seller bro
    ]
  }
];
