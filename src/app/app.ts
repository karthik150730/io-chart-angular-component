import { Component } from '@angular/core';
import { ChartComponent, ChartOptions } from './chart/chart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChartComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  chartOptions: ChartOptions = {
    type: 'pie',   
    title: 'Sales Report',
    series: [
      { name: 'Offline', value: 30, color: 'red' },
      { name: 'Online', value: 70, color: 'blue' },
      { name: 'Retail', value: 50, color: 'green' }
    ]
  };

}
