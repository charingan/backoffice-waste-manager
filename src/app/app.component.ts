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

  tnbFilterRoutes = ["tnb-filter",
    "tnb-article/info",
    "tnb-article/file"];
  
  isFilter(): boolean {
    const substring = this.router.url;
    return this.tnbFilterRoutes.some(item => substring.slice(1).includes(item));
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
