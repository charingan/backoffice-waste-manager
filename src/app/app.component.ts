import { Component, inject } from '@angular/core';
import { AccountService } from './services/account.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxPermissionsService } from 'ngx-permissions';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { NotificationService } from './services/notification.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'tnb-web';
  userFullName: any;
  userFullNameAbbr: any;
  changePasswordForm !: FormGroup

  confirmNewPasswordVisible : boolean = false
  newPasswordVisible : boolean = false
  oldPasswordVisible : boolean = false

  private fb = inject(FormBuilder)
  private notificationService = inject(NotificationService)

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
    this.changePasswordForm = this.fb.group({
      phoneNumber : [null , [Validators.required , Validators.maxLength(9)]],
      phoneNumberPrefix : ['+212' , [Validators.required]],
      oldPassword : [null , [Validators.required]],
      newPassword : [null , [Validators.required , Validators.minLength(6)]],
      confirmNewPassword : [null , [Validators.required , this.matchPasswordValidator('newPassword')]],
    })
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

  matchPasswordValidator(passwordField: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return { required: true };
      }
  
      const parent = control.parent;
      if (parent) {
        const password = parent.get(passwordField);
        if (password && control.value !== password.value) {
          return { confirm: true, error: true };
        }
      }
  
      return null;
    };
  }

  isEditModalVisible : boolean = false
  showEditModal()
  {
    this.isEditModalVisible = true
  }


  handleEditOk()
  {
    
    if(this.changePasswordForm.valid) {
      const data = {
        phoneNumber : "+212" + this.changePasswordForm.controls['phoneNumber'].value,
        oldPassword : this.changePasswordForm.controls['oldPassword'].value,
        newPassword : this.changePasswordForm.controls['newPassword'].value,
        confirmPassword : this.changePasswordForm.controls['confirmNewPassword'].value,
      }
      console.log(data);
      this.accountService.changePassword(data).subscribe({
        next : (response) => {
          console.log(response);
          this.notificationService.notify(this.notificationService.messages.success, "Mot de passe a été modifié avec success", "Mot de passe modifié!");
          this.isEditModalVisible = false
          this.logout()
        },
        error : (error) => {
          console.log("Error : ",error);
          this.notificationService.notify(this.notificationService.messages.error, "Mot de passe a n'été pas modifié", "Mot de passe pas modifié!");
          this.isEditModalVisible = false
        }
      })
    }
    else {
      Object.values(this.changePasswordForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }

  }

  handleEditCancel()
  {
    this.isEditModalVisible = false
  }
}
