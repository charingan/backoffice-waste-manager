import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms'
import { Router } from '@angular/router';
import { Observable, timer } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { AccountService } from '../../services/account.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit
{

  passwordVisible = false;
  currentYear = new Date();
  isLoading = false;

  constructor(private fb: FormBuilder, private accountService: AccountService, private route: Router, private notificationServ: NotificationService) { }

  public get username()
  {
    return this.loginForm.controls['username'].value
  }
  public get password()
  {
    return this.loginForm.controls['password'].value
  }

  loginForm!: FormGroup

  ngOnInit(): void
  {
    this.accountService.logout();
    this.loginForm = this.fb.group({
      username: [null, [Validators.required]],
      password: [null, [Validators.required, Validators.minLength(4)]]
    })
  }
  submit()
  {
    if (this.loginForm.valid)
    {
      this.isLoading = true;

      const loginRequest = {
        username: this.username,
        password: this.password
      }

      this.accountService.login(loginRequest).subscribe({
        next: () => {
          this.route.navigate(['/dashboard']).then(() =>
            {
              window.location.reload();
            });
        },
        error: (error) => {
          this.isLoading = false;
          this.notificationServ.notify(this.notificationServ.messages.error, "Nom d'utilisateur ou mot de passe incorrect ", error);
        }
      })
    }
    else
    {
      Object.values(this.loginForm.controls).forEach(control =>
      {
        if (control.invalid)
        {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}