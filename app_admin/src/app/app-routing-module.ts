import { authGuard } from './services/auth-guard';
import { Login } from './login/login';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TripList } from './trip-list/trip-list';
import { AddTrip } from './add-trip/add-trip';
import { EditTrip } from './edit-trip/edit-trip';

const routes: Routes = [
    { path: 'login', component: Login },
    { path: '', component: TripList, canActivate: [authGuard] },
    { path: 'add-trip', component: AddTrip, canActivate: [authGuard] },
    { path: 'edit-trip/:code', component: EditTrip, canActivate: [authGuard] },
    { path: '**', redirectTo: '' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {}
