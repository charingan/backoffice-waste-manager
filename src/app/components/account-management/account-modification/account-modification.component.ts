import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { AgentService } from '../../../services/agent.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-account-modification',
  templateUrl: './account-modification.component.html',
  styleUrl: './account-modification.component.css'
})
export class AccountModificationComponent implements OnInit{
  private location = inject(Location)
  private agentService = inject(AgentService)
  passwordVisible:boolean = false


  private fb = inject(FormBuilder)
  modificationAccountForm : FormGroup = this.fb.group({
    firstName : [null , [Validators.required]],
    lastName : [null , [Validators.required]],
    username : [null , [Validators.required]],
    password : [null , [Validators.required]],
    confirmPassword : [null , [Validators.required, this.confirmPasswordValidator('password')]],
  })


  ngOnInit(): void
  {
    this.agentService.getAgentById(
      (data) => {
        this.modificationAccountForm.controls['firstName'].patchValue(data.firstName)
        this.modificationAccountForm.controls['lastName'].patchValue(data.lastName)
        this.modificationAccountForm.controls['username'].patchValue(data.username)
        this.modificationAccountForm.controls['password'].patchValue(data.password)
      }
    )
  }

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

  editForm()
  {
    if(this.modificationAccountForm.valid)
    {
    this.agentService.updateAgent(this.modificationAccountForm.value)
    }
    else {
    Object.values(this.modificationAccountForm.controls).forEach(control => {
      if (control.invalid) {
        control.markAsDirty();
        control.updateValueAndValidity({ onlySelf: true });
      }
    })
    }
  }

}
