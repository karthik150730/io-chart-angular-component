import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ChartOptions {
  type: 'line' | 'column' | 'pie';
  title: string;
  series: {
    name: string;
    value: number;
    color: string;
  }[];
}

@Component({
  selector: 'io-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart.html',
  styleUrls: ['./chart.scss']
})
export class ChartComponent implements OnChanges {

  @Input() chartOptions!: ChartOptions;

  maxValue = 0;
  totalValue = 0;

  ngOnChanges() {
    if (!this.chartOptions?.series?.length) return;

    this.maxValue = Math.max(...this.chartOptions.series.map(s => s.value));
    this.totalValue = this.chartOptions.series.reduce((sum, s) => sum + s.value, 0);
  }

  getLinePoints(): string {
    const width = 300;
    const height = 200;
    const step = width / (this.chartOptions.series.length - 1);

    return this.chartOptions.series
      .map((item, i) => {
        const x = i * step;
        const y = height - (item.value / this.maxValue) * height;
        return `${x},${y}`;
      })
      .join(' ');
  }

  getPiePath(index: number): string {
    let startAngle = 0;

    for (let i = 0; i < index; i++) {
      startAngle += (this.chartOptions.series[i].value / this.totalValue) * 360;
    }

    const value = this.chartOptions.series[index].value;
    const angle = (value / this.totalValue) * 360;
    const endAngle = startAngle + angle;

    const radius = 100;
    const center = 120;
    const largeArc = angle > 180 ? 1 : 0;

    const startX = center + radius * Math.cos(Math.PI * startAngle / 180);
    const startY = center + radius * Math.sin(Math.PI * startAngle / 180);

    const endX = center + radius * Math.cos(Math.PI * endAngle / 180);
    const endY = center + radius * Math.sin(Math.PI * endAngle / 180);

    return `
      M ${center},${center}
      L ${startX},${startY}
      A ${radius},${radius} 0 ${largeArc} 1 ${endX},${endY}
      Z
    `;
  }
}
