import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { NotificationService } from '../../services/notification.service';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { io, Socket } from 'socket.io-client';
import { CitizenService } from '../../services/citizen.service';

@Component({
  selector: 'app-verify-citizen',
  templateUrl: './verify-citizen.component.html',
  styleUrl: './verify-citizen.component.css',
})
export class VerifyCitizenComponent {
  radioValue = '0';
  verificationForm!: FormGroup;
  isVerifying = false;
  getCitizen = null;
  socket!: Socket;

  constructor(
    private fb: FormBuilder,
    private location: Location,
    private notificationService: NotificationService,
    private citizenService: CitizenService,
    private route: Router
  ) {
    this.socket = io('ws://192.168.1.49:5000');
  }

  ngOnInit() {
    this.verificationForm = this.fb.group({
      qrCode: [null],
      phoneNumberPrefix: ['+212'],
      phoneNumber: [
        null,
        [Validators.pattern('^[0-9]{10}'), this.onlyNumbersValidator],
      ],
      radiostatus: new FormControl(''),
    });

    this.socket.on('connect', () => {
      console.log('Socket connected: ', this.socket.id);
    });

    this.socket.on('get_qr', (data) => {
      this.verificationForm.controls['qrCode'].setValue(data.qr_code);
    });
  }
 
  onlyNumbersValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;

    if (!value) {
      return null; // Allow empty values, required validation is handled separately
    }

    const isNumbersOnly = /^[0-9]+$/.test(value);
    const isTenDigits = value.length === 10;

    if (!isNumbersOnly) {
      return { onlyNumbers: true };
    }

    if (!isTenDigits) {
      return { tenDigits: true };
    }

    return null;
  }
  updateValidation(value: any): void {
    const phoneControl = this.verificationForm.get('phoneNumber');
    const qrCodeControl = this.verificationForm.get('qrCode');

    if (value === '1') {
      qrCodeControl?.clearValidators();
      phoneControl?.setValidators([
        Validators.required,
        Validators.nullValidator,
        this.onlyNumbersValidator,
      ]);
    } else {
      phoneControl?.clearValidators();
      qrCodeControl?.setValidators([
        Validators.required,
        Validators.nullValidator,
      ]);
    }

    qrCodeControl?.updateValueAndValidity();
    phoneControl?.updateValueAndValidity();
  }
  cancel() {
    this.location.back();
  }
  async submitVerificationForm(): Promise<void> {
    if (this.verificationForm.valid && !this.isVerifying) {
      this.isVerifying = true;

      const request = {
        qrCode: this.verificationForm.controls['qrCode'].value,
        phoneNumber: this.verificationForm.controls['phoneNumber'].value
      };

      await this.citizenService.search(request).toPromise();
      setTimeout(() => {
        this.notificationService.notify(
          this.notificationService.messages.success,
          'Verification',
          'Citoyen valid'
        );
        this.route.navigate(['/measure-trash']);
      }, 500);
      return;
    } else {
      Object.values(this.verificationForm.controls).forEach((control) => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}
