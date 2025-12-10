import { Routes } from '@angular/router';
import { TabsPage } from './tabs/tabs.page';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path:'pages',
    loadChildren: ()=>import('./pages/pages.route').then((m)=>m.PAGES_ROUTES),
  },
  {
    path: 'otp',
    loadComponent: () => import('./pages/otp/otp.page').then( m => m.OtpPage)
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/profile.page').then( m => m.ProfilePage)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
 {
        path:'tabs',
        loadChildren:()=> import('./tabs/tabs.route').then((m)=>m.TABS_ROUTES),
        
    },
  {
    path: 'import',
    loadComponent: () => import('./tabs/import/import.page').then( m => m.ImportPage)
  },
  {
    path: 'report',
    loadComponent: () => import('./tabs/report/report.page').then( m => m.ReportPage)
  },
  {
    path: 'subscription',
    loadComponent: () => import('./tabs/subscription/subscription.page').then( m => m.SubscriptionPage)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./tabs/dashboard/dashboard.page').then( m => m.DashboardPage)
  },
  {
    path: 'users',
    loadComponent: () => import('./pages/users/users.page').then( m => m.UsersPage)
  },
  {
    path: 'filter',
    loadComponent: () => import('./pages/filter/filter.page').then( m => m.FilterPage)
  },
  {
    path: 'lead-detail',
    loadComponent: () => import('./tabs/lead-detail/lead-detail.page').then( m => m.LeadDetailPage)
  },
  {
    path: 'status',
    loadComponent: () => import('./pages/status/status.page').then( m => m.StatusPage)
  },
  {
    path: 'display',
    loadComponent: () => import('./pages/display/display.page').then( m => m.DisplayPage)
  }
];
