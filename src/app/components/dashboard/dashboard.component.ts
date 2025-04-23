import { Component, inject } from '@angular/core';
import { Chart } from 'angular-highcharts';
import { TrashTypeService } from '../../services/trashType.service';
import { ArticleService } from '../../services/transaction.service';
import { filter, firstValueFrom } from 'rxjs';
import { Location } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent
{


  private trashService = inject(TrashTypeService)
  private transactionService = inject(ArticleService)
  private location = inject(Location)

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


  filterData = {
    agentId : null,
    startDate : this.firstDayOfMonth.toISOString(),
    endDate : new Date().toISOString(),
  }

  invalidData = {
    agentId : null,
    startDate : this.firstDayOfMonth.toISOString(),
    endDate : new Date().toISOString(),
  }



  constructor() { }

  async ngOnInit(): Promise<void>
  {
    this.getTotalTrashWeightByType = await firstValueFrom(
        this.transactionService.getTransactionsWithTrashTypeCategoryWithWeight(this.filterData)
    );

    this.getNotValidTrashDepositsByType = await firstValueFrom(
      this.transactionService.getInvalidTransaction(this.invalidData)
    );

    this.deposits = await firstValueFrom(
      this.transactionService.getCountOfDeposits(this.filterData)
    );
  


    this.setupTotalTrashWeightByTypeColumnChart();
    this.setupNotValidTrashDepositsByTypePieChart();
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
      agentId : null,
      startDate : (this.date[0] as Date).toISOString(),
      endDate : (this.date[1] as Date).toISOString(),
    }

    this.transactionService.getCountOfDeposits(this.filterData).subscribe({
      next : (response) => {
        console.log(response);
        
        this.deposits =  response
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
        console.log("Filter Works");
      },
      error: (error) => {
        console.log('Error: ',error);
      }
    })
    this.invalidData = {
      agentId : null,
      startDate : (this.date[0] as Date).toISOString(),
      endDate : (this.date[1] as Date).toISOString(),
    }
    // invalid transactions
    this.transactionService.getInvalidTransaction(this.invalidData).subscribe({
      next: (response) => {
        this.getNotValidTrashDepositsByType = response
        console.log("Invalid Transaction Works");
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  // getCategories()
  // {
  //   const data = {
  //     agentId : null,
  //     startDate : this.date[0],
  //     endDate : this.date[1],
  //   }
  //   this.transactionService.getTrashTypeCategoriesWithWeight().subscribe({
  //     next: (response) => {
  //       console.log(response);
  //     },
  //     error: (error) => {
  //       console.log('Error : ',error);
  //     }
  //   })
  // }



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
  async notValidTrashDepositsByType(): Promise<void>
  {
    try
    {
      this.loadingNotValidTrashDepositsByType = true;

      // const data = await this.paymentOrderService.lastfourYearsHasQuittance().toPromise();
      // this.getTotalTashWeightByType = data.sort((a, b) => b.year);

      setTimeout(() =>
      {
        this.loadingNotValidTrashDepositsByType = false;
      }, 1000);

    } catch (error)
    {
      console.error("Error loading data:", error);
      this.loadingNotValidTrashDepositsByType = false;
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
        data: this.getTotalTrashWeightByType.map(cat => cat.categoryWeight ?? 0),
        colorByPoint: true
      }]
    };


    this.totalTrashWeightByTypeColumnChart = new Chart(this.totalTrashWeightByTypeColumnChartOptions);

  }
  private setupNotValidTrashDepositsByTypePieChart()
  {
    let serieData: any[] = [];

    this.notValidTrashDepositsByTypePieChartOptions = {
      chart: {
        type: 'pie',
        plotShadow: false,
      },
      title: {
        text: 'Dépôts non valide',
        floating: true,
        verticalAlign: 'middle',
      },
      colors: ['#052B56', '#059872'],
      credits: {
        enabled: false
      },
      plotOptions: {
        pie: {
          innerSize: '99%',
          borderWidth: 20,
          borderColor: '',
          slicedOffset: 0,
          dataLabels: {
            connectorWidth: 0,
          },
        },
      },
      series: [
        {
          type: 'pie',
          name: 'Nombre total',
          data: serieData,
        }
      ]
    };

    this.getNotValidTrashDepositsByType.forEach(element =>
    {

      serieData.push({ name: element.year, y: element.totalValue });

    });

    serieData.push({ name: "Déchets non triés", y: 20 });
    serieData.push({ name: "Présence de matières organiques", y: 12 });

    this.notValidTrashDepositsByTypePieChart = new Chart(this.notValidTrashDepositsByTypePieChartOptions);
  }
}
