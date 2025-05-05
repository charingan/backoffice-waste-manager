import { Component, inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzTableComponent, NzTableQueryParams } from 'ng-zorro-antd/table';
import { NotificationService } from '../../services/notification.service';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { CitizenService } from '../../services/citizen.service';

@Component({
  selector: 'app-user-tracking',
  templateUrl: './user-tracking.component.html',
  styleUrl: './user-tracking.component.css'
})
export class UserTrackingComponent {
  loading = false;
  pageIndex = 1;
  pageSize = 5;
  total = 0;
  pagingParams = { fullName: null, identityCard: null, status: null, pageSize: this.pageSize, pageNumber: this.pageIndex };
  listOfData: any[] = [];

  private location = inject(Location)


  filterForm!: FormGroup;
  @ViewChild('articlesTable', { static: false }) articlesTable!: NzTableComponent<any>;

  constructor(private notificationService: NotificationService, private router: Router, private fb: FormBuilder , private citizenService : CitizenService)
  {
    this.filterForm = this.fb.group({
      cin: [null],
      fullName: [null],
      status: [null],
      phoneNumber: [null,[Validators.maxLength(9)]],
    });
  }

  async ngOnInit(): Promise<void>
  {
    this.citizenService.getAllCitizens().subscribe({
      next : (response) => {
        this.listOfData = response
      },
      error : (error) => {
        console.log('Error : ',error);
      }
    })
  }
  async reset(): Promise<void>
  {
    this.pageIndex = 1
    this.articlesTable.nzPageIndex = 1;
    this.pagingParams = {fullName:null, identityCard: null, status: null, pageNumber: this.pageIndex, pageSize: this.pageSize };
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
  async search(): Promise<void>
  {

    this.pageIndex = 1;
    this.articlesTable.nzPageIndex = 1;
    
    this.pagingParams = {fullName: null, identityCard: null, status:null, pageNumber: this.pageIndex, pageSize: this.pageSize };
    this.hideModal();

  }
  onQueryParamsChange(params: NzTableQueryParams): void
  {
    const { pageSize, pageIndex } = params;
    this.pagingParams.pageSize = params.pageSize;
    this.pagingParams.pageNumber = params.pageIndex;
    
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
