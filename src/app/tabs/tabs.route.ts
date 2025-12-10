import { Routes } from "@angular/router";
import { TabsPage } from "./tabs.page";

export const TABS_ROUTES:Routes=[{
    path:'',
    component:TabsPage,
    children:[
        {
            path:'lead',
            loadComponent:()=>import('./lead/lead.page').then((m)=>m.LeadPage),
        },
         {
            path:'lead-detail',
            loadComponent:()=>import('./lead-detail/lead-detail.page').then((m)=>m.LeadDetailPage),
        },
         {
            path:'import',
            loadComponent:()=>import('./import/import.page').then((m)=>m.ImportPage),
        },
        {
            path:'dashboard',
            loadComponent:()=>import('./dashboard/dashboard.page').then((m)=>m.DashboardPage),
        },
         {
            path:'report',
            loadComponent:()=>import('./report/report.page').then((m)=>m.ReportPage),
        },
        {
            path:'subscription',
            loadComponent:()=>import('./subscription/subscription.page').then((m)=>m.SubscriptionPage),
        },
        // {
        //     path:'',
        //     redirectTo:'lead',
        //     pathMatch:'full'
        // }
    ],
},
];
