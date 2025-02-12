import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { AgentService } from '../../../services/agent.service';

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

  // going back to the previous page
  cancel()
  {
    this.location.back()
  }

  ngOnInit(): void {

    this.agentService.getAgents().subscribe(
      (data) => {
        this.listOfData = data
      },
      (error) => {
        console.log("Error has occured :",error);
      }
    )

  }

  editAgent(id:any)
  {
    
  }

}
