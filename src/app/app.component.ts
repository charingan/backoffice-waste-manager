import { Component } from '@angular/core';
import { AccountService } from './services/account.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxPermissionsService } from 'ngx-permissions';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'tnb-web';
  userFullName: any;
  userFullNameAbbr: any;

  userTrackingrRoutes = ["users-tracking",
  "users-tracking/Casper/history"];

  dashboardRoutes = ["dashboard"];

  agentListRoutes = ["account-list"];

  kioskListRoutes = ["kiosks"];

  rewardListRoutes = ["rewards"];

  TrashTypeListRoutes = ["trash-type-list"];

  trashTypeCategoryRoutes = ["category-list"];





  
  isDashboard(): boolean {
    const substring = this.router.url;
    return this.dashboardRoutes.some(item => substring.slice(1).includes(item));
  }

  isUserTracking(): boolean {
    const substring = this.router.url;
    return this.userTrackingrRoutes.some(item => substring.slice(1).includes(item));
  }

  isAgentList(): boolean {
    const substring = this.router.url;
    return this.agentListRoutes.some(item => substring.slice(1).includes(item));
  }

  isKioskList(): boolean {
    const substring = this.router.url;
    return this.kioskListRoutes.some(item => substring.slice(1).includes(item));
  }

  isRewardList(): boolean {
    const substring = this.router.url;
    return this.rewardListRoutes.some(item => substring.slice(1).includes(item));
  }

  isTrashTypeList(): boolean {
    const substring = this.router.url;
    return this.TrashTypeListRoutes.some(item => substring.slice(1).includes(item));
  }

  isTrashCategoryList(): boolean {
    const substring = this.router.url;
    return this.trashTypeCategoryRoutes.some(item => substring.slice(1).includes(item));
  }

  constructor(public accountService: AccountService, private route: ActivatedRoute, private router: Router, private permissionsService: NgxPermissionsService) {
  }

  ngOnInit() {

    const user = JSON.parse(sessionStorage.getItem('user') as string);
    
    if (user == null) return;
    
    this.accountService.setUser(user);

    const firstNameInitial = user.firstName.charAt(0).toUpperCase();
    const lastNameInitial = user.lastName.charAt(0).toUpperCase();
    this.userFullNameAbbr = firstNameInitial + lastNameInitial;
    this.userFullName = user.firstName + ' ' + user.lastName;
  }

  logout() {
    this.accountService.logout();
    this.router.navigate(['/login']);
  }
}
