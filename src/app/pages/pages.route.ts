import { Routes } from "@angular/router";

export const PAGES_ROUTES:Routes=[
    {
        path:'login',
        loadComponent:()=> import('./login/login.page').then((m)=>m.LoginPage),
    },
    {
        path:'otp',
        loadComponent:()=> import('./otp/otp.page').then((m)=>m.OtpPage),
    },
     {
        path:'profile',
        loadComponent:()=> import('./profile/profile.page').then((m)=>m.ProfilePage),
    },
    {
        path:'users',
        loadComponent:()=> import('./users/users.page').then((m)=>m.UsersPage),
    },
    {
        path:'filter',
        loadComponent:()=> import('./filter/filter.page').then((m)=>m.FilterPage),
    },
    {
        path:'status',
        loadComponent:()=> import('./status/status.page').then((m)=>m.StatusPage),
    },
    {
        path:'display',
        loadComponent:()=> import('./display/display.page').then((m)=>m.DisplayPage),
    },
    
]