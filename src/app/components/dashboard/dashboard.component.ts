import { Component, inject } from '@angular/core';
import { Chart } from 'angular-highcharts';
import { TrashTypeService } from '../../services/trashType.service';
import { ArticleService } from '../../services/transaction.service';
import { filter } from 'rxjs';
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
  date:any

  totalTrashWeightByTypeColumnChart: any;
  totalTrashWeightByTypeColumnChartOptions: any;
  getTotalTrashWeightByType: any;
  loadingTotalTrashWeightByType = false;


  notValidTrashDepositsByTypePieChart: any;
  notValidTrashDepositsByTypePieChartOptions: any;
  getNotValidTrashDepositsByType: any;
  loadingNotValidTrashDepositsByType = false;



  constructor() { }

  async ngOnInit(): Promise<void>
  {
    
    this.trashService.getAll().subscribe({
      next: (response) => {
        console.log(response);
        this.allTrashTypes = response
      },
      error: (error) => {
        console.log("Error: ",error);
      }
    })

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
    const filterData = {
      agentId : null,
      citizenId : null,
      trashTypeId : this.selectedTrashType,
      startDate : this.date[0],
      endDate : this.date[1],
      pageIndex : 1,
      pageSize : 10
    }
    // filter
    this.transactionService.getFilteredTrasaction(filterData).subscribe({
      next: (response) => {
        console.log(response);
        console.log("Filter Works");
      },
      error: (error) => {
        console.log('Error: ',error);
      }
    })
    const invalidData = {
      agentId : null,
      startDate : this.date[0],
      endDate : this.date[1],
    }
    // invalid transactions
    this.transactionService.getInvalidTransaction(invalidData).subscribe({
      next: (response) => {
        console.log(response);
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
        categories: [
          'Plastique',
          'Papier',
          'Metaux',
          'Verre',
        ],
      },
      yAxis: {
        title: {
          text: 'Poids (Kg)',
        },
      },
      series: [{
        name: 'Type de déchets',
        data: [12, 25, 58, 12],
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

    // this.getNotValidTrashDepositsByType.forEach(element =>
    // {

    //   serieData.push({ name: element.year, y: element.totalValue });

    // });

    serieData.push({ name: "Déchets non triés", y: 20 });
    serieData.push({ name: "Présence de matières organiques", y: 12 });

    this.notValidTrashDepositsByTypePieChart = new Chart(this.notValidTrashDepositsByTypePieChartOptions);
  }
}
