import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { permitDashboard } from './helpers/routes-permissions';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { MeasureTrashComponent } from './components/measure-trash/measure-trash.component';
import { RegisterCitizenComponent } from './components/register-citizen/register-citizen.component';
import { ListCitizensComponent } from './components/list-citizens/list-citizens.component';
import { ListDepositsComponent } from './components/list-deposits/list-deposits.component';
import { VerifyCitizenComponent } from './components/verify-citizen/verify-citizen.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full'},
  { path: 'login', component: LoginComponent},

  { path: 'dashboard', component: DashboardComponent, pathMatch: 'full', canActivate: [] },
  { path: 'measure-trash', component: MeasureTrashComponent, pathMatch: 'full', canActivate: [] },
  { path: 'register-citizen', component: RegisterCitizenComponent, pathMatch: 'full', canActivate: [] },
  { path: 'list-citizens', component: ListCitizensComponent, pathMatch: 'full', canActivate: [] },
  { path: 'list-deposits', component: ListDepositsComponent, pathMatch: 'full', canActivate: [] },
  { path: 'verify-citizen', component: VerifyCitizenComponent, pathMatch: 'full', canActivate: [] },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }