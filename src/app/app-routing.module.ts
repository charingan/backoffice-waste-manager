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
import { UserTrackingComponent } from './components/user-tracking/user-tracking.component';
import { AccountListComponent } from './components/account-management/account-list/account-list.component';
import { AccountModificationComponent } from './components/account-management/account-modification/account-modification.component';
import { AccountCreationComponent } from './components/account-management/account-creation/account-creation.component';
import { CategoryListComponent } from './components/trash-category/category-list/category-list.component';
import { TrashTypeListComponent } from './components/trash-type/trash-type-list/trash-type-list.component';
import { RewardListComponent } from './components/reward/reward-list/reward-list.component';
import { KioskListComponent } from './components/kiosk/kiosk-list/kiosk-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full'},
  { path: 'login', component: LoginComponent},

  { path: 'dashboard', component: DashboardComponent, pathMatch: 'full', canActivate: [] },
  { path: 'measure-trash', component: MeasureTrashComponent, pathMatch: 'full', canActivate: [] },
  { path: 'users-tracking', component: UserTrackingComponent, pathMatch: 'full', canActivate: [] },
  { path: 'account-list', component: AccountListComponent, pathMatch: 'full', canActivate: [] },
  { path: 'account-modification/:id', component: AccountModificationComponent, pathMatch: 'full', canActivate: [] },
  // { path: 'account-creation', component: AccountCreationComponent, pathMatch: 'full', canActivate: [] },
  { path: 'category-list', component: CategoryListComponent, pathMatch: 'full', canActivate: [] },
  { path: 'trash-type-list', component: TrashTypeListComponent, pathMatch: 'full', canActivate: [] },
  { path: 'rewards', component: RewardListComponent, pathMatch: 'full', canActivate: [] },
  { path: 'kiosks', component: KioskListComponent, pathMatch: 'full', canActivate: [] },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }