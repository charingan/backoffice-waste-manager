import { Location } from '@angular/common';
import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { AgentService } from '../../../services/agent.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Router } from '@angular/router';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NotificationService } from '../../../services/notification.service';
import { NzTableComponent } from 'ng-zorro-antd/table';

interface IAgent {
  id : string | null
  fullName: string;
  identityCard: string;
  phoneNumber: string;
  agentType: string;
  isAssignedToKiosk: boolean;
}

interface IFilterAgent {
  fullName : string | null,
  phoneNumber : string | null,
  identityCard : string | null,
  agentType : string | null
}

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
  allData: any[] = [];
  displayData: any[] = [];
  listOfAgents = [
  {
    id: 1,
    fullName: "Mohamed Hamdaoui",
    identityCard: "AB123456",
    phoneNumber: "0612345678",
    agentType: "kiosk"
  },
  {
    id: 2,
    fullName: "Sara Benali",
    identityCard: "CD234567",
    phoneNumber: "0623456789",
    agentType: "kiosk"
  },
  {
    id: 3,
    fullName: "Youssef Najib",
    identityCard: "EF345678",
    phoneNumber: "0634567890",
    agentType: "backoffice"
  },
  {
    id: 4,
    fullName: "Leila Amouri",
    identityCard: "GH456789",
    phoneNumber: "0645678901",
    agentType: "backoffice"
  },
  {
    id: 5,
    fullName: "Anas Kabbaj",
    identityCard: "IJ567890",
    phoneNumber: "0656789012",
    agentType: "kiosk"
  }
];
  agentForm : FormGroup;
  agentFilterForm : FormGroup
  modificationAccountForm : FormGroup
  passwordVisible = false;
  isLoading = false;
  confirmPasswordVisible = false;
  pagingParams = { fullName: null, identityCard: null, phoneNumber: null, agentType : null , pageSize: this.pageSize, pageNumber: this.pageIndex };
  isAgentModificationVisible:boolean = false

  @ViewChild('basicTable', { static: false }) agentTable!: NzTableComponent<any>;
  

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
      phoneNumber : [null , [Validators.required , Validators.maxLength(9) , Validators.minLength(9) , Validators.pattern(/^\d{9}$/)]],
      prefix : ['+212'],
      identityCard : [null , [Validators.required]],
      agentType : [null , [Validators.required]],
      password : [null , [Validators.required]],
      confirmPassword : [null , [Validators.required , this.matchPasswordValidator('password')]],
    })

    this.agentFilterForm = this.fb.group({
      phoneNumber : [null , [Validators.required]],
      agentType : [null , [Validators.required]],
      identityCard : [null , [Validators.required]],
      fullName : [null , [Validators.required]],
    })

    this.modificationAccountForm = this.fb.group({
      firstName : [null , [Validators.required]],
      lastName : [null , [Validators.required]],
      phoneNumber : [null , [Validators.required , Validators.maxLength(9) , Validators.minLength(9)]],
      identityCard : [null , [Validators.required]],
      agentType : [null , [Validators.required]],
      prefix : ['+212']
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
    return
    const filterData : IFilterAgent = {
      agentType : null,
      fullName : null,
      identityCard : null,
      phoneNumber : null
    }
    this.agentService.getAgents(filterData).subscribe({
      next: (data) => {
        // this.listOfAgents.set(data)
        this.allData = data
      },
      error: (error) => {
        console.log("Error has occured :",error);
      }
    })

  }

  reset()
  {
    // const filterData : IFilterAgent = {
    //   agentType : null,
    //   fullName : null,
    //   identityCard : null,
    //   phoneNumber : null
    // }
    // this.agentService.getAgents(filterData).subscribe({
    //   next: (data) => {
    //     this.listOfAgents.set(data)
    //     this.allData = data
    //   },
    //   error: (error) => {
    //     console.log("Error has occured :",error);
    //   }
    // })
  }


  isFilterVisible : boolean = false
  showFilterModal()
  {
    this.isFilterVisible = true
  }

    hideModal(): void
  {
    this.agentFilterForm.reset();
    this.isFilterVisible = false;
    this.isAgentModificationVisible = false
  }

  async search(): Promise<void>
  {
    const filterData : IFilterAgent = {
      agentType : this.agentFilterForm.controls['agentType'].value,
      fullName : this.agentFilterForm.controls['fullName'].value,
      identityCard : this.agentFilterForm.controls['identityCard'].value,
      phoneNumber : this.agentFilterForm.controls['phoneNumber'].value ? "+212" + this.agentFilterForm.controls['phoneNumber'].value : null
    }
    console.log('entered!');
    
    this.agentService.getAgents(filterData).subscribe({
      next : (response) => {
        console.log(response);
        // this.listOfAgents.set(response)
        this.hideModal();
      },
      error : (error) => {
        console.log("Error : ",error);
      }
    })

  }


  updateDisplayData(): void {
    const startIndex = (this.pageIndex - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.displayData = this.allData.slice(startIndex, endIndex);
  }

  onPageChange(index: number): void {
    this.pageIndex = index;
    this.updateDisplayData();
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.pageIndex = 1; // reset to first page
    this.updateDisplayData();
  }

  modifiedAgent : any
  showEditModal(id:any , fullName , phoneNumber , identityCard , agentType)
  {
    this.isAgentModificationVisible = true
    this.modifiedAgent = id

    this.modificationAccountForm.controls['firstName'].patchValue(fullName.split(' ')[0])
    this.modificationAccountForm.controls['lastName'].patchValue(fullName.split(' ')[1])
    this.modificationAccountForm.controls['phoneNumber'].patchValue(phoneNumber.split('+212')[1])
    this.modificationAccountForm.controls['identityCard'].patchValue(identityCard)
    this.modificationAccountForm.controls['agentType'].patchValue(agentType)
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
        phoneNumber : "+212" + this.agentForm.controls['phoneNumber'].value,
        identityCard : this.agentForm.controls['identityCard'].value,
        agentType : this.agentForm.controls['agentType'].value,
        password : this.agentForm.controls['password'].value,
        confirmPassword : this.agentForm.controls['confirmPassword'].value,
      }

      this.agentService.createAgent(newAgent).subscribe({
        next: (response) => {
          const signalAgent : IAgent = {
            id : null,
            fullName : newAgent.firstName + '' + newAgent.lastName,
            agentType : newAgent.agentType,
            identityCard : newAgent.identityCard,
            phoneNumber : newAgent.phoneNumber,
            isAssignedToKiosk : false
          }
          console.log(response);
          console.log(this.agentForm.value);

          // this.listOfAgents.update(agents => [...agents, signalAgent]);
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


  editAgent()
  {

  }
}
