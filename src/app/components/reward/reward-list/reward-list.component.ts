import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RewardService } from '../../../services/reward.service';

@Component({
  selector: 'app-reward-list',
  templateUrl: './reward-list.component.html',
  styleUrl: './reward-list.component.css'
})
export class RewardListComponent implements OnInit {

  receiptList:any[]=[]
  productList:any[]=[]
  serviceList:any[]=[]
  isFetched:boolean = false

  private location = inject(Location)
  private rewardService = inject(RewardService)

  ngOnInit(): void {
      this.rewardService.getAllRewards().subscribe({
        next: (response) => {
          // this.rewardLists = response.reward
          this.receiptList = response.reward.BON_D_ACHAT.services
          this.productList = response.reward.PRODUCT.categories
          this.serviceList = response.reward.SERVICE_ACCESS.services
          console.log("receipt :",this.receiptList);
          console.log("product :",this.productList);
          console.log("service :",this.serviceList);
          
          this.isFetched = true
        },
        error: (error) => {
          console.log('Error :',error);
        }
      })
  }


  cancel()
  {
    this.location.back()
  }


}
