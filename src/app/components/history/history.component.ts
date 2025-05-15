import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CitizenService } from '../../services/citizen.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrl: './history.component.css'
})
export class HistoryComponent implements OnInit{

  userId : any
  historyData:any
  combinedHistory:any


  private route = inject(ActivatedRoute)
  private location = inject(Location)
  private citizenService = inject(CitizenService)

  async ngOnInit(): Promise<void> {

    this.userId = this.route.snapshot.paramMap.get('cin');

    const citizenFilter = {
      cin : null,
      fullName : this.userId,
      status : null,
      phoneNumber : null,
      address : null
    }

    this.historyData = await firstValueFrom(
      this.citizenService.getCitizens(citizenFilter)
    )


    console.log("Data : ",this.historyData);
    
    const deposits = this.historyData[0].depositHistory ?? [];
    const rewards = this.historyData[0].rewardHistory ?? [];

    const maxLength = Math.max(deposits.length, rewards.length);

    this.combinedHistory = Array.from({ length: maxLength }, (_, i) => ({
      deposit: deposits[i] ?? null,
      reward: rewards[i] ?? null
    }));

    console.log("Array : ",this.combinedHistory);
    
  }


  cancel()
  {
    this.location.back()
  }


}
