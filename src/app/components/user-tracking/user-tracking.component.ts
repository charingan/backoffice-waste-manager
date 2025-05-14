import { Component, inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzTableComponent, NzTableQueryParams } from 'ng-zorro-antd/table';
import { NotificationService } from '../../services/notification.service';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { CitizenService } from '../../services/citizen.service';

interface IFilter {
  cin : string | null,
  fullName : string | null,
  status : string | null,
  phoneNumber : string | null,
  address : string | null
}

@Component({
  selector: 'app-user-tracking',
  templateUrl: './user-tracking.component.html',
  styleUrl: './user-tracking.component.css'
})
export class UserTrackingComponent {
  loading = false;
  pageIndex = 1;
  pageSize = 5;
  displayData : any
  allData : any
  total = 0;
  listOfData: any[] = [];

  citizenFilter : IFilter = {
    cin : null,
    fullName : null,
    status : null,
    phoneNumber : null,
    address : null
  }

  private location = inject(Location)
  private route = inject(Router)


  filterForm!: FormGroup;
  @ViewChild('citizenTable', { static: false }) citizenTable!: NzTableComponent<any>;

  constructor(private notificationService: NotificationService, private router: Router, private fb: FormBuilder , private citizenService : CitizenService)
  {
    this.filterForm = this.fb.group({
      cin: [null],
      fullName: [null],
      status: [null],
      address: [null],
      phoneNumber: [null,[Validators.maxLength(9)]],
    });
  }

  async ngOnInit(): Promise<void>
  {
    this.citizenService.getCitizens(this.citizenFilter).subscribe({
      next : (response) => {
        this.listOfData = response
        this.allData = response
        console.log(this.listOfData);
        
      },
      error : (error) => {
        console.log('Error : ',error);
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

  async reset(): Promise<void>
  {
    this.citizenFilter = {fullName:null, cin: null, status: null, phoneNumber: null , address : null };
    this.citizenService.getCitizens(this.citizenFilter).subscribe({
      next : (response) => {
        this.listOfData = response
        this.allData = response
        console.log(this.listOfData);
        
      },
      error : (error) => {
        console.log('Error : ',error);
      }
    })
  }
  isVisibleMiddle = false;
  showModal(): void
  {
    this.isVisibleMiddle = true;
  }
  hideModal(): void
  {
    this.filterForm.reset();
    this.isVisibleMiddle = false;
  }
  showHistory(citizenIdentityCard)
  {
    this.router.navigate(['/users-tracking' , citizenIdentityCard , 'history'])
  }
  async search(): Promise<void>
  {

    this.pageIndex = 1;
    this.citizenTable.nzPageIndex = 1;
    
    this.citizenFilter = {
      address : this.filterForm.controls['address'].value,
      cin : this.filterForm.controls['cin'].value,
      fullName : this.filterForm.controls['fullName'].value,
      phoneNumber : this.filterForm.controls['phoneNumber'].value ? "+212" + this.filterForm.controls['phoneNumber'].value : null,
      status : this.filterForm.controls['status'].value,
    };

    this.citizenService.getCitizens(this.citizenFilter).subscribe({
      next : (response) => {
        console.log('response : ' , response);
        console.log('listData : ' , this.listOfData);
        this.listOfData = response
        this.hideModal();
      },
      error : (error) => {
        console.log("Error : ", error);
      }
    })

  }
  onQueryParamsChange(params: NzTableQueryParams): void
  {
    const { pageSize, pageIndex } = params;
    // this.pagingParams.pageSize = params.pageSize;
    // this.pagingParams.pageNumber = params.pageIndex;
    
    // this.loadTnbs();
  }
  displayDeposit(depositId: any)
  {
    this.router.navigate(['/deposit/info', depositId]);
    // const token = this.generateToken(10);
    // this.router.navigate(['/tnb-article/info/', { details: { token: token } }]);
  }

  cancel()
  {
    this.location.back()
  }
}
