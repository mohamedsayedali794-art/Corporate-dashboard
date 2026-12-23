import { Routes } from '@angular/router';
import { Notfound } from './shared/components/notfound/notfound';
import { authGuard } from './core/guards/auth-guard';
import { backloginGuard } from './core/guards/backlogin-guard';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path: 'login',loadComponent: () => import('./pages/login/login').then(m => m.Login)},
    {path:'pendingRequest',canActivate:[authGuard],loadComponent:()=>import('./pages/pendingrequest/pendingrequest').then(c=>c.Pendingrequest),title:'pending-Request'},
    {path:'changepassword',canActivate:[authGuard],loadComponent:()=>import('./pages/changepassword/changepassword').then(c=>c.Changepassword),title:'change-password'},
    {path:'employeesBycompany/:id',canActivate:[authGuard],loadComponent:()=>import('./pages/employees-by-company/employees-by-company').then((c)=>c.EmployeesByCompany),title:'EmployeesByCompany'},
    {path:'details-Employee/:id',canActivate:[authGuard],loadComponent:()=>import('./pages/details-employees/details-employees').then((c)=>c.DetailsEmployees),title:'DetailsEmployees'},
    {path:'DetailsPending/:id',canActivate:[authGuard],loadComponent:()=>import('./pages/details-pending/details-pending').then((c)=>c.DetailsPending),title:'DetailsPending'},
    {path:'Companies-Management',canActivate:[authGuard],loadComponent:()=>import('./pages/companies/companies').then((c)=>c.Companies),title:'Companies-Management'},
    {path:'Details-corporate/:id',loadComponent:()=>import('./pages/details-corporate/details-corporate').then((c)=>c.DetailsCorporate),title:'Details-corporate'},
    {path:'Add-Corporate',loadComponent:()=>import('./pages/addcorporate/addcorporate').then((c)=>c.Addcorporate),title:'Add-corporate'},
    {path:'update-corporate/:id',loadComponent:()=>import('./pages/update-corporate/update-corporate').then((c)=>c.UpdateCorporate),title:'Update-corporate'},
    {path:'**',component:Notfound,title:'404 Page Not Found'}
];
