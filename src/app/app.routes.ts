import { Routes } from '@angular/router';
import { Register } from './components/auth/register/register';
import { Login } from './components/auth/login/login';
import { Catalog } from './components/user/catalog/catalog';
import { authGuard } from './guards/auth';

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
  }
];
