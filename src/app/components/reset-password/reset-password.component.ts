import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { NzFlexDirective } from 'ng-zorro-antd/flex';
import { ChangeDetectorRef } from '@angular/core';
import { NotificationService } from '../../services/notification.service';
import { OtpService } from '../../services/opt.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AccountService } from '../../services/account.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})




export class ResetPasswordComponent {
  private fb = inject(FormBuilder)
  private accountService = inject(AccountService)
  private notificationService = inject(NotificationService)
  private otpService = inject(OtpService)
  private cdr = inject(ChangeDetectorRef)
  private route = inject(Router)
  private location = inject(Location)
  otpFormControl = new FormControl('');

  current = 0;
  processing = false;

  isLoading : boolean = false
  isPasswordVisible : boolean = false
  isConfirmPasswordVisible : boolean = false

  currentYear = new Date()

  steps = [
    { title: 'Numero de telephone', description: 'Entrer votre numero de telephone' },
    { title: 'Code de verification', description: 'Entrer le code envoyé sur votre téléphone' },
    { title: 'Réinitialiser le mot de passe', description: 'Entrer un nouveau mot de passe' }
  ];

  phoneForm = this.fb.group({
    phone : ['' , [Validators.required , Validators.maxLength(9) , Validators.minLength(9) , Validators.pattern(/^\d{9}$/)]],
    prefix : ['+212']
  });

  codeForm = this.fb.group({
    code: ['' , [Validators.required]]
  });

  passwordForm = this.fb.group({
    password: ['' , [Validators.required]],
    confirmPassword: ['' , [Validators.required , this.matchPasswordValidator('password')]]
  });

  constructor() {}

  async next(): Promise<any> {
    this.cdr.detectChanges();
    this.isLoading = true
    if (this.otpFormControl.value?.length === 4 && this.phoneForm.controls['phone'].value && this.current === 1) {
      const request = {
        phoneNumber: "+212" + this.phoneForm.controls['phone'].value,
        enteredOtp: this.otpFormControl.value,
      };

      console.log(request);
      
      try {
        const data = await firstValueFrom(this.otpService.verify(request));
        console.log(data);

        if (!data) {
          this.isLoading = false
          this.notificationService.notify(
            this.notificationService.messages.error,
            "Agent n'est pas verifié",
            'Verification'
          );
          return;
        }

        this.notificationService.notify(
          this.notificationService.messages.success,
          'Agent est verifié avec succès',
          'Verification success'
        );

        this.current += 1;
        this.isLoading = false
        
      } catch (error) {
        this.isLoading = false
        this.notificationService.notify(
          this.notificationService.messages.error,
          "Mot de passe n'est pas réinitialisé",
          'Erreur'
        );
      }
    }
    else {
      const data = {
        phoneNumber : this.phoneForm.controls['phone'].value
      }    
      try {
        const response = await firstValueFrom(this.otpService.send(data));
        this.current += 1;
        this.isLoading = false
        this.notificationService.notify(
          this.notificationService.messages.success,
          "SMS a été envoyé",
          "Envoi de SMS"
        );
      } 
      catch (error) {
        this.isLoading = false
        console.log("Error:", error);
        this.notificationService.notify(
          this.notificationService.messages.error,
          "SMS n'été pas envoyé",
          "Erreur"
        );
      }
    }
  }

  pre(): void {
    this.current -= 1;
    this.cdr.detectChanges();
  }

  done(): void {
    console.log("Final step submitted", this.passwordForm.value);
    this.isLoading = true

    if(this.passwordForm.valid)
    {
      const data = {
        phoneNumber : "+212" + this.phoneForm.controls['phone'].value,
        password : this.passwordForm.controls['password'].value,
        confirmPassword : this.passwordForm.controls['confirmPassword'].value,
      }

      this.accountService.resetPassword(data).subscribe({
        next : (response) => {
          this.isLoading = false
          console.log(response);
          this.notificationService.notify(
            this.notificationService.messages.success,
            "Le mot de passe a été réinitialisé avec succès",
            "Mot de passe a été réinitialisé"
          );
        },
        error : (error) => {
          this.isLoading = false
          console.log("Error : " , error);
          this.notificationService.notify(
            this.notificationService.messages.error,
            "Le mot de passe n'été pas réinitialisé",
            "Mot de passe n'été pas réinitialisé"
          );
        }
      })
    }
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

  cancel()
  {
    this.location.back()
  }


  otp: string[] = ['', '', '', ''];
  otpArray = Array(4).fill(0);

  onInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    if (/^[0-9]$/.test(value)) {
      this.otp[index] = value;
      // Move focus to next input
      const next = input.nextElementSibling as HTMLInputElement;
      if (next) next.focus();
    } else {
      input.value = '';
      this.otp[index] = '';
    }
  }

  onKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;
    if (event.key === 'Backspace' && !input.value && index > 0) {
      const prev = input.previousElementSibling as HTMLInputElement;
      if (prev) prev.focus();
    }
  }
  otpConfig = {
    length: 4,
    allowNumbersOnly: true,
    inputStyles: {
      width: '50px',
      height: '50px',
      'font-size': '20px',
      'border-radius': '8px',
      border: '2px solid #1890ff',
      'text-align': 'center',
    },
  };

  async onOtpChange(otp: string) {
    console.log('Entered OTP:', otp);

    // if (this.otpFormControl.value?.length === 4 && this.phoneForm.controls['phone'].value) {
      
      
    //   const request = {
    //     phoneNumber: this.phoneForm.controls['phone'].value,
    //     enteredOtp: this.otpFormControl.value,
    //   };

    //   try {
    //     const data = await this.otpService.verify(request).toPromise();
    //     console.log(data);

    //     if (!data) {
    //       this.notificationService.notify(
    //         this.notificationService.messages.error,
    //         "Citoyen n'est pas verifié",
    //         'Verification'
    //       );
    //       return;
    //     }
    //     this.notificationService.notify(
    //       this.notificationService.messages.success,
    //       'Mot de passe réinitialisé avec succès',
    //       'Réinitialisation'
    //     );
    //     this.route.navigate(['/login']);
    //     setTimeout(() => {
    //       window.location.reload();
    //     }, 1000);
        
    //   } catch (error) {
    //     this.notificationService.notify(
    //       this.notificationService.messages.error,
    //       "Mot de passe n'est pas réinitialisé",
    //       'Erreur'
    //     );
    //   }
    // }
  }
}
