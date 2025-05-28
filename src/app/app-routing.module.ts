import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { permitDashboard } from './helpers/routes-permissions';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { MeasureTrashComponent } from './components/measure-trash/measure-trash.component';
import { UserTrackingComponent } from './components/user-tracking/user-tracking.component';
import { AccountListComponent } from './components/account-management/account-list/account-list.component';
import { AccountModificationComponent } from './components/account-management/account-modification/account-modification.component';
import { CategoryListComponent } from './components/trash-category/category-list/category-list.component';
import { TrashTypeListComponent } from './components/trash-type/trash-type-list/trash-type-list.component';
import { RewardListComponent } from './components/reward/reward-list/reward-list.component';
import { KioskListComponent } from './components/kiosk/kiosk-list/kiosk-list.component';
import { HistoryComponent } from './components/history/history.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full'},
  { path: 'login', component: LoginComponent},
  { path: 'dashboard', component: DashboardComponent, pathMatch: 'full', canActivate: [AuthGuard] },
  { path: 'measure-trash', component: MeasureTrashComponent, pathMatch: 'full', canActivate: [AuthGuard] },
  { path: 'users-tracking', component: UserTrackingComponent, pathMatch: 'full', canActivate: [AuthGuard] },
  { path: 'account-list', component: AccountListComponent, pathMatch: 'full', canActivate: [AuthGuard] },
  { path: 'account-modification/:id', component: AccountModificationComponent, pathMatch: 'full', canActivate: [AuthGuard] },
  { path: 'category-list', component: CategoryListComponent, pathMatch: 'full', canActivate: [AuthGuard] },
  { path: 'trash-type-list', component: TrashTypeListComponent, pathMatch: 'full', canActivate: [AuthGuard] },
  { path: 'rewards', component: RewardListComponent, pathMatch: 'full', canActivate: [AuthGuard] },
  { path: 'kiosks', component: KioskListComponent, pathMatch: 'full', canActivate: [AuthGuard] },
  { path: 'users-tracking/:id/history', component: HistoryComponent, pathMatch: 'full', canActivate: [AuthGuard] },
  { path: 'reset-password', component: ResetPasswordComponent, pathMatch: 'full', canActivate: [] },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }