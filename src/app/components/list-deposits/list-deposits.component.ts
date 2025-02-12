import { Component, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NzTableComponent, NzTableQueryParams } from 'ng-zorro-antd/table';
import { NotificationService } from '../../services/notification.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-deposits',
  templateUrl: './list-deposits.component.html',
  styleUrl: './list-deposits.component.css'
})
export class ListDepositsComponent
{
  loading = false;
  pageIndex = 1;
  pageSize = 5;
  total = 0;
  pagingParams = { fullName: null, articleNumber: null, identityCard: null, rc: null, landTitle: null, landName: null, landType: null, secteur: null, pageSize: this.pageSize, pageNumber: this.pageIndex };
  listOfData: any[] = [];


  filterForm!: FormGroup;
  @ViewChild('articlesTable', { static: false }) articlesTable!: NzTableComponent<any>;

  constructor(private notificationService: NotificationService, private router: Router, private fb: FormBuilder) { }

  async ngOnInit(): Promise<void>
  {
    this.filterForm = this.fb.group({
      numArticle: [null],
      cin: [null],
      rc: [null],
      titreFoncier: [null],
      landName: [null],
      zone: [null],
      fullName: [null],
    });
  }
  async reset(): Promise<void>
  {
    this.pageIndex = 1
    this.articlesTable.nzPageIndex = 1;
    this.pagingParams = {fullName:null, articleNumber: null, identityCard: null, rc: null, landTitle: null, landName:null, landType: null, secteur: null, pageNumber: this.pageIndex, pageSize: this.pageSize };
    // await this.loadTnbs();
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
    
    this.pagingParams = {fullName: null, articleNumber: null, identityCard: null, rc: null, landTitle: null,landName:null, landType: null, secteur: null, pageNumber: this.pageIndex, pageSize: this.pageSize };
    this.hideModal();
    // await this.loadTnbs();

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
}
