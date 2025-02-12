import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router'
import { NgxPermissionsService } from 'ngx-permissions';

@Injectable({
  providedIn: 'root',
})

export class hasRoleGuard implements CanActivate {

  constructor(private permissionsService: NgxPermissionsService, private router: Router) {}

  async canActivate(): Promise<boolean> {
    
    const hasPermission = await this.permissionsService.hasPermission('AV');
    return true;
  }
}
