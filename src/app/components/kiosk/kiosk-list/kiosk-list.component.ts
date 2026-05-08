import { Location } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { KioskService } from '../../../services/kiosk.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AgentService } from '../../../services/agent.service';
import { NotificationService } from '../../../services/notification.service';
import { NzTableQueryParams } from 'ng-zorro-antd/table';


interface IKioskData {
  id: string;
  isAssigned: boolean;
  kioskNumber: number;
  location: string;
  agentId : string | null;
  agentName : string | null;
}


@Component({
  selector: 'app-kiosk-list',
  templateUrl: './kiosk-list.component.html',
  styleUrl: './kiosk-list.component.css'
})
export class KioskListComponent {

  pageIndex = 1;
  pageSize = 5;
  displayData : any
  allData : any

  private location = inject(Location)
  private kioskService = inject(KioskService)
  private agentService = inject(AgentService)
  private notificationService = inject(NotificationService)
  private fb = inject(FormBuilder)

  listOfKiosks =  [
  { id: 1, kioskNumber: 'K001', location: 'Avenue Mohammed V, Berkane', isAssigned: true, agentName: 'Ahmed Benali' },
  { id: 2, kioskNumber: 'K002', location: 'Rue Al Qods, Berkane', isAssigned: false, agentName: null },
  { id: 3, kioskNumber: 'K003', location: 'Place de la Gare, Berkane', isAssigned: true, agentName: 'Sara El Mansouri' },
  { id: 4, kioskNumber: 'K004', location: 'Boulevard Hassan II, Berkane', isAssigned: false, agentName: null },
  { id: 5, kioskNumber: 'K005', location: 'Quartier Al Amal, Berkane', isAssigned: true, agentName: 'Mohamed HAMDAOUI' },
  { id: 6, kioskNumber: 'K006', location: 'Zone Industrielle, Berkane', isAssigned: false, agentName: null },
  { id: 7, kioskNumber: 'K007', location: 'Centre Commercial, Berkane', isAssigned: true, agentName: 'Fatima Zahra' },
  { id: 8, kioskNumber: 'K008', location: 'Rue de la Liberté, Berkane', isAssigned: false, agentName: null }
]; 
  kioskForm!:FormGroup
  assignedAgent:any
  agentsList:any[] = []

  editCache: { [key: string]: { edit: boolean; agent: any } } = {};
  

  constructor() 
  {
    this.kioskForm = this.fb.group({
      kioskNumber : [null , [Validators.required]],
      location : [null , [Validators.required]],
    })
  }


  ngOnInit(): void {

    this.getKiosks()

    this.getAgents()
  }

  getKiosks()
  {
    this.kioskService.getKiosks().subscribe({
      next: (response) => {
        console.log(response);
        // this.listOfKiosks.set(response)
        this.allData = response
        this.updateEditCache()
        // console.log("kiosk signal : ",Object.values(this.listOfKiosks()));
        
      },
      error: (error) => {
        console.log("Error :",error);
      }
    })
  }

  getAgents()
  {
    const filterData = {
      agentType : null,
      fullName : null,
      identityCard : null,
      phoneNumber : null
    }


    this.agentService.getAgents(filterData).subscribe({
      next : (response) => {
        this.agentsList = response.filter(agent => agent.isAssignedToKiosk === false && agent.agentType === 'kiosk' || agent.agentType === 'Kiosk');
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

  onQueryParamsChange(params: NzTableQueryParams): void
  {
    const { pageSize, pageIndex } = params;
  }

  cancel()
  {
    this.location.back()
  }

  isVisible = false;

  showModal(): void {
    this.isVisible = true;
  }

  removeSelectedAgent(selectedAgent)
  {
    const agentIndex = this.agentsList.findIndex(agent => agent === selectedAgent)
    this.agentsList.slice(agentIndex)
  }

  handleOk(): void {
    console.log(this.kioskForm.value);
    if (this.kioskForm.valid) {


      const newKiosk: any = {
        kioskNumber: this.kioskForm.controls['kioskNumber'].value,
        location: this.kioskForm.controls['location'].value,
      }

      this.kioskService.postKiosk(newKiosk).subscribe({
        next: (response) => {
          const signalKiosk : IKioskData = {
            agentId : null,
            agentName : null,
            id : response,
            isAssigned : false,
            kioskNumber : this.kioskForm.controls['kioskNumber'].value,
            location : this.kioskForm.controls['location'].value
          }
          console.log(response);
          // this.listOfKiosks.update(kiosks => [...kiosks, signalKiosk]);
          this.isVisible = false;
          this.updateEditCache()
          this.notificationService.notify(this.notificationService.messages.success, "Kiosk a été ajouter avec success", "Kiosk ajouté!");
        },
        error: (error) => {
          console.log("Error: ",error);
          this.notificationService.notify(this.notificationService.messages.error, "Kiosk n'été pas ajouté", "Kiosk pas ajouté!");
        }
      })
    } else {
      Object.values(this.kioskForm.controls).forEach(control => {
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

  updateEditCache(): void {
    // this.listOfKiosks().forEach(item => {
    //   this.editCache[item.id] = {
    //     edit: false,
    //     agent: item.agentId ?? null
    //   };
    // });
  }

  assign(agentId)
  {
    this.editCache[agentId].edit = true
  }

  unassign(kiosk)
  {
    this.kioskService.unassignKiosk({assignmentId : kiosk.assignedId}).subscribe({
      next : (response) => {
        this.getAgents()
        this.notificationService.notify(this.notificationService.messages.success, "Kiosk a été désaffecté avec success", "Kiosk désaffecté!");
        console.log(response);
        this.getKiosks()
      },
      error : (error) => {
        console.log("Error : ",error);
        this.notificationService.notify(this.notificationService.messages.error, "Kiosk n'été pas désaffecté", "Kiosk pas désaffecté!");
      }
    })
  }


  lastestAgentSaved:any
  lastestAgentNameSaved:any
  saveAssign(kioskId , agentName)
  {
    this.lastestAgentNameSaved = agentName
    this.lastestAgentSaved = this.editCache[kioskId].agent
    const data = {
      agentId : this.editCache[kioskId].agent,
      kioskId : kioskId,
      assignedAt : (new Date()).toISOString()
    }
    console.log(data);
    // return
    this.kioskService.assignKioskToAgent(data).subscribe({
      next : (response) => {
        console.log(response);
        // this.listOfKiosks.update(kiosks =>
        //   kiosks.map(kiosk =>
        //     kiosk.id === kioskId ? { ...kiosk, isAssigned: true , agentId : this.editCache[kioskId].agent , agentName : agentName} : kiosk
        //   )
        // );
        this.notificationService.notify(this.notificationService.messages.success, "Kiosk a été affecté avec success", "Kiosk affecté!");
        this.editCache[kioskId].edit = false
        this.getKiosks()
      },
      error : (error) => {
        console.log("Error :",error);
        this.notificationService.notify(this.notificationService.messages.error, "Kiosk n'été pas affecté", "Kiosk pas affecté!");
        this.editCache[kioskId].edit = false
      }
    })
  }
  cancelAssign(kioskId)
  {
    this.editCache[kioskId].edit = false
  }

  deleteKiosk(id)
  {
    console.log(id);
    this.kioskService.deleteKiosk(id).subscribe({
      next : (response) => {
        console.log(response);
        this.notificationService.notify(this.notificationService.messages.success, "Kiosk a été supprimé avec success", "Kiosk supprimé!");
        this.getKiosks()
      },
      error : (error) => {
        this.notificationService.notify(this.notificationService.messages.error, "Kiosk n'été pas supprimé", "Kiosk pas supprimé!");
      }
    })
  }

  isEditModalVisible : boolean = false
  editedKiosk : any
  showEditModal(id , kioskNumber , location)
  {
    this.editedKiosk = id
    this.isEditModalVisible = true
    this.kioskForm.controls['kioskNumber'].patchValue(kioskNumber)
    this.kioskForm.controls['location'].patchValue(location)
  }


  handleEditOk()
  {
    const newData = {
      id : this.editedKiosk,
      kioskNumber : this.kioskForm.controls['kioskNumber'].value,
      location : this.kioskForm.controls['location'].value
    }

    this.kioskService.updateKiosk(newData).subscribe({
      next : (response) => {
        console.log(response);
        this.notificationService.notify(this.notificationService.messages.success, "Kiosk a été modifié avec success", "Kiosk modifié!");
        this.isEditModalVisible = false
        this.getKiosks()
      },
      error : (error) => {
        console.log("Error : ",error);
        this.notificationService.notify(this.notificationService.messages.error, "Kiosk a n'été pas modifié", "Kiosk pas modifié!");
        this.isEditModalVisible = false
      }
    })
  }

  handleEditCancel()
  {
    this.isEditModalVisible = false
  }

}
