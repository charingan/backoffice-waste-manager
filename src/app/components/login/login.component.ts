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

  public get phoneNumber()
  {
    return this.loginForm.controls['phoneNumber'].value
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
      phoneNumber: ['0630125478', [Validators.required]],
      password: ['string', [Validators.required, Validators.minLength(4)]]
    })
  }
  submit()
  {
    if (this.loginForm.valid)
    {
      this.isLoading = true;

      const loginRequest = {
        phoneNumber: "+212" + this.phoneNumber.substring(1),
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
          this.notificationServ.notify(this.notificationServ.messages.error, "Nom d'utilisateur ou mot de passe incorrect", "Erreur");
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