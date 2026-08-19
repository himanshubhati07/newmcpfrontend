import { Routes } from '@angular/router'; import { authGuard } from './guards/auth.guard'; import { ShellComponent } from './layout/shell/shell.component';
export const routes: Routes = [
 {path:'',redirectTo:'dashboard',pathMatch:'full'},
 {path:'login',loadComponent:()=>import('./pages/login/login.component').then(m=>m.LoginComponent)},
 {path:'forgot-password',loadComponent:()=>import('./pages/forgot-password/forgot-password.component').then(m=>m.ForgotPasswordComponent)},
 {path:'',component:ShellComponent,canActivate:[authGuard],children:[
  {path:'dashboard',loadComponent:()=>import('./pages/dashboard/dashboard.component').then(m=>m.DashboardComponent)},
  {path:'members',loadComponent:()=>import('./pages/members/members.component').then(m=>m.MembersComponent)},
  {path:'exercises',loadComponent:()=>import('./pages/exercises/exercises.component').then(m=>m.ExercisesComponent)},
  {path:'exercises/:id',loadComponent:()=>import('./pages/exercise-detail/exercise-detail.component').then(m=>m.ExerciseDetailComponent)}
 ]},
 {path:'**',loadComponent:()=>import('./pages/not-found/not-found.component').then(m=>m.NotFoundComponent)}
];
