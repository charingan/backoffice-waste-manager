import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { AgentService } from '../../../services/agent.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account-list',
  templateUrl: './account-list.component.html',
  styleUrl: './account-list.component.css'
})
export class AccountListComponent implements OnInit {

  loading = false;
  pageIndex = 1;
  pageSize = 5;
  pagingParams = { fullName: null, identityCard: null, status: null, pageSize: this.pageSize, pageNumber: this.pageIndex };

  listOfData: any[] = [];

  private location = inject(Location)
  private agentService = inject(AgentService)
  private modalService = inject(NzModalService)
  private messageService = inject(NzMessageService)
  private router = inject(Router)

  // going back to the previous page
  cancel()
  {
    this.location.back()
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
}
