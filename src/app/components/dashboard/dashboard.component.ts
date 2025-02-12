import { Component } from '@angular/core';
import { Chart } from 'angular-highcharts';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent
{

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
    this.setupTotalTrashWeightByTypeColumnChart();
    this.setupNotValidTrashDepositsByTypePieChart();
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
