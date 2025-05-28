import { NgModule } from '@angular/core';
import { ChartModule } from 'angular-highcharts';

import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { MeasureTrashComponent } from './components/measure-trash/measure-trash.component';
import { SharedModule } from './shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { fr_FR } from 'ng-zorro-antd/i18n';
import { DatePipe, DecimalPipe, HashLocationStrategy, LocationStrategy, registerLocaleData } from '@angular/common';
import fr from '@angular/common/locales/fr';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { HTTP_INTERCEPTORS, provideHttpClient } from '@angular/common/http';
import { JwtInterceptor } from './interceptors/jwt.interceptor';
import { NgxPermissionsModule } from 'ngx-permissions';
import { JwtModule } from '@auth0/angular-jwt';
import { LoginComponent } from './components/login/login.component';
import { RegisterCitizenComponent } from './components/register-citizen/register-citizen.component';
import { ListCitizensComponent } from './components/list-citizens/list-citizens.component';
import { ListDepositsComponent } from './components/list-deposits/list-deposits.component';
import { NgOtpInputModule } from 'ng-otp-input';
import { VerifyCitizenComponent } from './components/verify-citizen/verify-citizen.component';
import { UserTrackingComponent } from './components/user-tracking/user-tracking.component';
import { AccountListComponent } from './components/account-management/account-list/account-list.component';
import { AccountCreationComponent } from './components/account-management/account-creation/account-creation.component';
import { AccountModificationComponent } from './components/account-management/account-modification/account-modification.component';
import { CategoryListComponent } from './components/trash-category/category-list/category-list.component';
import { TrashTypeListComponent } from './components/trash-type/trash-type-list/trash-type-list.component';
import { RewardListComponent } from './components/reward/reward-list/reward-list.component';
import { KioskListComponent } from './components/kiosk/kiosk-list/kiosk-list.component';
import { HistoryComponent } from './components/history/history.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';


registerLocaleData(fr);

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    MeasureTrashComponent,
    LoginComponent,
    RegisterCitizenComponent,
    ListCitizensComponent,
    ListDepositsComponent,
    VerifyCitizenComponent,
    UserTrackingComponent,
    AccountListComponent,
    AccountCreationComponent,
    AccountModificationComponent,
    CategoryListComponent,
    TrashTypeListComponent,
    RewardListComponent,
    KioskListComponent,
    HistoryComponent,
    ResetPasswordComponent,
  ],
  imports: [
    SharedModule,
    ReactiveFormsModule,
    ChartModule,
    NgxPermissionsModule.forRoot(),
    JwtModule.forRoot({
      config: {
        disallowedRoutes: []
      }
    }),
    NgOtpInputModule,
  ],
  providers: [DecimalPipe, DatePipe, { provide: NZ_I18N, useValue: fr_FR },
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
    { provide: LocationStrategy, useClass: HashLocationStrategy },
    provideAnimationsAsync(),
    provideHttpClient()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
