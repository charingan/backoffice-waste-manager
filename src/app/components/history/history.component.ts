import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CitizenService } from '../../services/citizen.service';
import { firstValueFrom } from 'rxjs';
import { NzTableQueryParams } from 'ng-zorro-antd/table';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrl: './history.component.css'
})
export class HistoryComponent implements OnInit{

  userId : any
  historyData:any
  combinedHistory:any


  pageIndex = 1;
  pageSize = 5;
  displayData : any
  allData : any
  total = 0;
  listOfData: any[] = [
  {
    deposit: { date: new Date('2025-02-20'), trashType: 'Iron', quantity: 5, unit: 'Kg' },
    reward: { assignedDate: new Date('2025-02-22'), rewardName: 'Food Voucher', quantity: 1 }
  },
  {
    deposit: { date: new Date('2025-03-05'), trashType: 'Plastic', quantity: 10, unit: 'Kg' },
    reward: { assignedDate: new Date('2025-03-06'), rewardName: 'Bus Ticket', quantity: 2 }
  },
  {
    deposit: { date: new Date('2025-03-15'), trashType: 'Glass', quantity: 3, unit: 'Kg' },
    reward: { assignedDate: new Date('2025-03-20'), rewardName: 'Football Match Ticket', quantity: 1 }
  },
  {
    deposit: { date: new Date('2025-04-01'), trashType: 'Aluminium', quantity: 2, unit: 'Kg' },
    reward: null
  }
];


  private route = inject(ActivatedRoute)
  private location = inject(Location)
  private citizenService = inject(CitizenService)

  async ngOnInit(): Promise<void> {

    return
    this.userId = this.route.snapshot.paramMap.get('id');

    const citizenFilter = {
      id : this.userId,
      cin : null,
      fullName : null,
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


}
