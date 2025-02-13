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
    username : [null , [Validators.required]],
    password : [null , [Validators.required]],
    confirmPassword : [null , [Validators.required, this.confirmPasswordValidator('password')]],
  })



  ngOnInit(): void {
    
  }

  


  // checking if passwords matches
  confirmPasswordValidator(passwordField: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.parent) {
        return null; // Parent form is not yet available
      }
  
      const password = control.parent.get(passwordField)?.value;
      const confirmPassword = control.value;
  
      if (!confirmPassword) {
        return { required: true }; // Confirm password is required
      }
  
      if (password !== confirmPassword) {
        return { confirmMismatch: true }; // Passwords don't match
      }
  
      return null; // Valid input (passwords match)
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
