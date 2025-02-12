import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NotificationService } from '../../services/notification.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-citizen',
  templateUrl: './register-citizen.component.html',
  styleUrl: './register-citizen.component.css',
})
export class RegisterCitizenComponent {
  registrationForm!: FormGroup;
  otpFormControl = new FormControl('');
  isRegistering = false;
  citizenPhoneNumber = "0687953220";
  isVerifying = false;
  isRegistered = false;

  otpConfig = {
    length: 4,
    allowNumbersOnly: true,
    inputStyles: {
      width: '50px',
      height: '50px',
      'font-size': '20px',
      'border-radius': '8px',
      'border': '2px solid #1890ff',
      'text-align': 'center'
    }
  };

  constructor(
    private fb: FormBuilder,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(){
    this.registrationForm = this.fb.group({
      phoneNumberPrefix: ['+212'],
      phoneNumber: [null, [Validators.pattern('^[0-9]{10}'), this.onlyNumbersValidator]],
    });
  }

  onOtpChange(otp: string) {
    console.log('Entered OTP:', otp);

    if (this.otpFormControl.value?.length === 4 && this.citizenPhoneNumber) {
      //call verify api and display a message wether the verification is succeded or not
      this.isVerifying = true;
    }
    
  }

  onlyNumbersValidator(control: FormControl) {
    const value = control.value;

    if (value === null || value === undefined || value === '') {
      return null;
    }

    const isNumbersOnly = /^[0-9]+$/.test(value);

    return isNumbersOnly ? null : { onlyNumbers: true };
  }

  async submitForm(): Promise<void> {
    if (this.registrationForm.valid && !this.isRegistering) {
      this.isRegistering = true;

      const registerClientForm = {
        phone: this.registrationForm.controls['phoneNumber'].value,
      };

      setTimeout(() => {
        this.notificationService.notify(
          this.notificationService.messages.success,
          'Client creer avec succee!',
          'Registration client'
        );
        window.location.reload();
      }, 500);
    } else {
      Object.values(this.registrationForm.controls).forEach((control) => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}
