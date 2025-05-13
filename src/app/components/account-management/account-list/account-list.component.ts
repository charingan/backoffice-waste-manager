import { Location } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { AgentService } from '../../../services/agent.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Router } from '@angular/router';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-account-list',
  templateUrl: './account-list.component.html',
  styleUrl: './account-list.component.css'
})
export class AccountListComponent implements OnInit {

  loading = false;
  isVisible = false;
  pageIndex = 1;
  pageSize = 5;
  listOfAgents = signal<any[]>([])
  agentForm : FormGroup;
  passwordVisible = false;
  isLoading = false;
  confirmPasswordVisible = false;
  pagingParams = { fullName: null, identityCard: null, status: null, pageSize: this.pageSize, pageNumber: this.pageIndex };

  listOfData: any[] = [];

  private location = inject(Location)
  private agentService = inject(AgentService)
  private modalService = inject(NzModalService)
  private messageService = inject(NzMessageService)
  private router = inject(Router)
  private fb = inject(FormBuilder)
  private notification = inject(NotificationService)

    constructor() 
    {
      this.agentForm = this.fb.group({
        firstName : [null , [Validators.required]],
        lastName : [null , [Validators.required]],
        phoneNumber : [null , [Validators.required]],
        identityCard : [null , [Validators.required]],
        agentType : [null , [Validators.required]],
        password : [null , [Validators.required]],
        confirmPassword : [null , [Validators.required , this.matchPasswordValidator('password')]],
      })
    }

  // going back to the previous page
  cancel()
  {
    this.location.back()
  }

  showModal(): void {
    this.isVisible = true;
  }

  ngOnInit(): void {

    this.agentService.getAgents().subscribe({
      next: (data) => {
        this.listOfData = data
      },
      error: (error) => {
        console.log("Error has occured :",error);
      }
    })

  }

  editAgent(id:any)
  {
    this.router.navigate(['/account-modification' , id])
  }

  deleteAgent(id:any)
  {
    this.modalService.confirm({
      nzTitle: '<i>Do you Want to delete these items?</i>',
      nzContent: '<b>Some descriptions</b>',
      nzOnOk: () => {
        this.agentService.deleteAgent(id).subscribe({
          next: () => {
            this.messageService.create('success' , `L'agent a été supprimé`)
          },
          error: (error) => {
            this.messageService.create('error' , `L'agent n'est pas supprimé`)
            console.log('there has been a problem : ',error);
          }
        })
      }
    });
  }


  handleOk(): void {
    console.log(this.agentForm.value);

    if (this.agentForm.valid  && !this.isLoading) {
      this.isLoading = true
      const newAgent = {
        firstName : this.agentForm.controls['firstName'].value,
        lastName : this.agentForm.controls['lastName'].value,
        phoneNumber : "+212" + (this.agentForm.controls['phoneNumber'].value as string).substring(1),
        identityCard : this.agentForm.controls['identityCard'].value,
        agentType : this.agentForm.controls['agentType'].value,
        password : this.agentForm.controls['password'].value,
        confirmPassword : this.agentForm.controls['confirmPassword'].value,
      }

      this.agentService.createAgent(newAgent).subscribe({
        next: (response) => {
          this.listOfAgents.update(agents => [...agents, newAgent]);
          this.isVisible = false;
          this.notification.notify('success' , "L'agent a ete ajouter" , "Creation d'agent")
        },
        error: (error) => {
          console.log("Error: ",error);
        }
      })
    } else {
      Object.values(this.agentForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  handleCancel(): void {
    console.log('Button cancel clicked!');
    this.isVisible = false;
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
}
