import { Routes } from '@angular/router';
import { NetworkTableComponent } from './shared/components/network-table/network-table.component';
import { ProfileComponent } from './shared/components/profile/profile.component';
import { SettingsComponent } from './shared/components/settings/settings.component';
import { CompaniesTableComponent } from './shared/components/companies-table/companies-table.component';
import { JobsTableComponent } from './shared/components/jobs-table/jobs-table.component';

export const routes: Routes = [
    {
        path: '', component: NetworkTableComponent,
    },
    {
        path: 'network', component: NetworkTableComponent
    },
    {
        path: 'companies', component: CompaniesTableComponent
    },
    {
        path: 'jobs', component: JobsTableComponent
    },
    {
        path: 'profile/:userId', component : ProfileComponent
    },
    {
        path:'settings', component:SettingsComponent
    },
    {
        path: '**', redirectTo: ''
    }
];
