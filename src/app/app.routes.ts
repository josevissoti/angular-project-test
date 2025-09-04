import { RouterModule, Routes } from '@angular/router';
import { ListComponent } from './list-component/list-component';
import { AddClientComponent } from './add-client-component/add-client-component';
import { ClientComponent } from './client-component/client-component';
import { ClientDetailComponent } from './client-detail-component/client-detail-component';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    { path: 'list', component: ListComponent },
    { path: 'add-client', component: AddClientComponent },
    { path: 'clients/:id', component: ClientComponent },
    { path: 'client-detail', component: ClientDetailComponent },
    { path: '', redirectTo: '/list', pathMatch: 'full' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
}) export class AppRoutingModele { }