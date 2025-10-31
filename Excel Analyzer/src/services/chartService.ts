import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, BarElement, ArcElement } from 'chart.js';
import { ChartConfig } from '../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export class ChartService {
  static getChartOptions(type: string, config: ChartConfig) {
    const baseOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: config.title || 'Chart',
          font: {
            size: 18,
            weight: 'bold',
          },
        },
        legend: {
          position: 'top' as const,
        },
        tooltip: {
          mode: 'index' as const,
          intersect: false,
        },
      },
    };

    switch (type) {
      case 'line':
        return {
          ...baseOptions,
          scales: {
            x: {
              display: true,
              title: {
                display: true,
                text: config.xAxis,
              },
            },
            y: {
              display: true,
              title: {
                display: true,
                text: Array.isArray(config.yAxis) ? config.yAxis.join(', ') : config.yAxis,
              },
            },
          },
          interaction: {
            mode: 'nearest' as const,
            axis: 'x' as const,
            intersect: false,
          },
        };

      case 'bar':
        return {
          ...baseOptions,
          scales: {
            x: {
              display: true,
              title: {
                display: true,
                text: config.xAxis,
              },
            },
            y: {
              display: true,
              title: {
                display: true,
                text: Array.isArray(config.yAxis) ? config.yAxis.join(', ') : config.yAxis,
              },
              beginAtZero: true,
            },
          },
        };

      case 'scatter':
        return {
          ...baseOptions,
          scales: {
            x: {
              type: 'linear' as const,
              position: 'bottom' as const,
              title: {
                display: true,
                text: config.xAxis,
              },
            },
            y: {
              title: {
                display: true,
                text: Array.isArray(config.yAxis) ? config.yAxis.join(', ') : config.yAxis,
              },
            },
          },
        };

      case 'pie':
        return {
          ...baseOptions,
          plugins: {
            ...baseOptions.plugins,
            legend: {
              position: 'right' as const,
            },
          },
        };

      default:
        return baseOptions;
    }
  }

  static downloadChart(canvas: HTMLCanvasElement, fileName: string, format: 'png' | 'pdf' = 'png') {
    if (format === 'png') {
      const link = document.createElement('a');
      link.download = `${fileName}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  }

  static generateChartId(): string {
    return `chart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}