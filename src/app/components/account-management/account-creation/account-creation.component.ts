import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { AgentService } from '../../../services/agent.service';

@Component({
  selector: 'app-account-creation',
  templateUrl: './account-creation.component.html',
  styleUrl: './account-creation.component.css'
})
export class AccountCreationComponent implements OnInit{

  private location = inject(Location)
  private agentService = inject(AgentService)
  passwordVisible:boolean = false


  private fb = inject(FormBuilder)
  createAccountForm : FormGroup = this.fb.group({
    firstName : [null , [Validators.required]],
    lastName : [null , [Validators.required]],
    identityCard : [null , [Validators.required]],
    phoneNumber : [null , [Validators.required , Validators.pattern(/^[0-9]{9}$/)]],
    phoneNumberPrefix : ['+212'],
    password : [null , [Validators.required]],
    confirmPassword : [null , [Validators.required, this.confirmPasswordValidator('password')]],
  })



  ngOnInit(): void {
    
  }

  


  // checking if passwords matches
  confirmPasswordValidator(passwordField: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.parent) {
        return null;
      }
  
      const password = control.parent.get(passwordField)?.value;
      const confirmPassword = control.value;
  
      if (!confirmPassword) {
        return { required: true };
      }
  
      if (password !== confirmPassword) {
        return { confirmMismatch: true };
      }
  
      return null;
    };
  }

  // going back to the previous page
  cancel()
  {
    this.location.back()
  }

  submitForm()
  {
   if(this.createAccountForm.valid)
   {
    const data = {
      'firstName' : this.createAccountForm.controls['firstName'].value,
      'lastName' : this.createAccountForm.controls['lastName'].value,
      'phoneNumber' : this.createAccountForm.controls['phoneNumberPrefix'].value + this.createAccountForm.controls['phoneNumber'].value,
      'identityCard' : this.createAccountForm.controls['identityCard'].value,
      'password' : this.createAccountForm.controls['password'].value,
      'confirmPassword' : this.createAccountForm.controls['confirmPassword'].value
    }
    this.agentService.createAgent(data).subscribe({
      next: (response) => {
        console.log(response);
      },
      error: (error) => {
        console.log(error);
      }
    })
   }
   else {
    Object.values(this.createAccountForm.controls).forEach(control => {
      if (control.invalid) {
        control.markAsDirty();
        control.updateValueAndValidity({ onlySelf: true });
      }
    })
   }
  }

}
