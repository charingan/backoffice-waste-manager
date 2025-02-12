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
    this.accountService.setCurrentUser(user);

    if (user == null) return;
    
    if (user.user.fullName) {

      const names = user.user.fullName.split(' ');
      const firstNameInitial = names[0].charAt(0).toUpperCase();
      const lastNameInitial = names.length > 1 ? names[names.length - 1].charAt(0).toUpperCase() : '';
      this.userFullNameAbbr = firstNameInitial + lastNameInitial;
      this.userFullName = user.user.fullName;
    }
    
    const permissons = user.user.roles.split(',');
    this.permissionsService.loadPermissions(permissons);
  }

  logout() {
    this.accountService.logout();
    this.router.navigate(['/login']);
  }
}
