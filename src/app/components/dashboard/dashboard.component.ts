import { Component, inject } from '@angular/core';
import { Chart } from 'angular-highcharts';
import { TrashTypeService } from '../../services/trashType.service';
import { ArticleService } from '../../services/transaction.service';
import { BehaviorSubject, filter, firstValueFrom, map } from 'rxjs';
import { Location } from '@angular/common';
import { AgentService } from '../../services/agent.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent
{


  private transactionService = inject(ArticleService)
  private location = inject(Location)
  private agentService = inject(AgentService)

  selectedTrashType:any
  allTrashTypes:any[] = []

  totalTrashWeightByTypeColumnChart: any;
  totalTrashWeightByTypeColumnChartOptions: any;
  getTotalTrashWeightByType: any;
  loadingTotalTrashWeightByType = false;


  notValidTrashDepositsByTypePieChart: any;
  notValidTrashDepositsByTypePieChartOptions: any;
  getNotValidTrashDepositsByType: any;
  loadingNotValidTrashDepositsByType = false;

  deposits:any

  now = new Date();
  firstDayOfMonth = new Date(this.now.getFullYear(), this.now.getMonth(), 1);

  date = [this.firstDayOfMonth, new Date()];
  selectedUser : any

  agents : any[] = []


  filterData = {
    agentId : null,
    startDate : this.formatDate(this.firstDayOfMonth),
    endDate : this.formatDate(new Date()),
  }


  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }



  constructor() { }

  async ngOnInit(): Promise<void>
  {
      this.getTotalTrashWeightByType = [
        { categoryName: "Plastique", totalWeight: 120 },
        { categoryName: "Métal", totalWeight: 75 },
        { categoryName: "Verre", totalWeight: 50 },
        { categoryName: "Papier", totalWeight: 90 }
      ];

      this.deposits = 250; // nombre total de dépôts

      this.agents = [
        { id: 1, fullName: "Hamza Boughrara", identityCard: "AB12345", phoneNumber: "0612345678", agentType: "kiosk" },
        { id: 2, fullName: "Agent Kiosk 2", identityCard: "BC23456", phoneNumber: "0623456789", agentType: "kiosk" },
        { id: 3, fullName: "Agent Backoffice", identityCard: "CD34567", phoneNumber: "0634567890", agentType: "backoffice" }
      ];

      // Call chart setup with fake data
      this.setupTotalTrashWeightByTypeColumnChart();
  }

  cancel()
  {
    this.location.back()
  }

  onChange(result: Date[]): void {
    console.log('onChange: ', result);
    console.log('DATE: ', this.date);
  }





  search()
  {
    this.filterData = {
      agentId : this.selectedUser ?? null,
      startDate : this.formatDate(this.date[0]),
      endDate : this.formatDate(this.date[1]),
    }
    return
    this.transactionService.getCountOfDeposits(this.filterData).subscribe({
      next : (response) => {
        console.log(response);
        this.deposits =  response
        this.totalTrashWeightByTypeColumnChart.options.series[0].data
      },
      error : (error) => {
        console.log(error);
      }
    })
    // filter
    this.transactionService.getTransactionsWithTrashTypeCategoryWithWeight(this.filterData).subscribe({
      next: (response) => {
        console.log(response);
        this.getTotalTrashWeightByType = response
        this.setupTotalTrashWeightByTypeColumnChart()
        console.log("Filter Works");
      },
      error: (error) => {
        console.log('Error: ',error);
      }
    })
  }



  async totalTrashWeightByType(): Promise<void>
  {
    try
    {
      this.loadingTotalTrashWeightByType = true;

      // const data = await this.paymentOrderService.lastfourYearsHasQuittance().toPromise();
      // this.getTotalTashWeightByType = data.sort((a, b) => b.year);

      setTimeout(() =>
      {
        this.loadingTotalTrashWeightByType = false;
      }, 1000);

    } catch (error)
    {
      console.error("Error loading data:", error);
      this.loadingTotalTrashWeightByType = false;
    }
  }


  private setupTotalTrashWeightByTypeColumnChart()
  {

    this.totalTrashWeightByTypeColumnChartOptions = {
      chart: {
        type: 'column',
      },
      title: {
        text: '',
      },
      colors: ["#3C6E47", "#4B0082", "#006400", "#191970"],

      xAxis: {
        categories: this.getTotalTrashWeightByType.map(cat => cat.categoryName),
      },
      yAxis: {
        title: {
          text: 'Poids (Kg)',
        },
      },
      series: [{
        name: 'Type de déchets',
        data: this.getTotalTrashWeightByType.map(cat => cat.totalWeight ?? 0),
        colorByPoint: true
      }]
    };


    this.totalTrashWeightByTypeColumnChart = new Chart(this.totalTrashWeightByTypeColumnChartOptions);
  }
}
