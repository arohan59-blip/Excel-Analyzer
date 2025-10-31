import * as XLSX from 'xlsx';
import { ExcelFile } from '../types';

export class ExcelService {
  static async parseExcelFile(file: File): Promise<ExcelFile> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        try {
          const data = event.target?.result;
          const workbook = XLSX.read(data, { type: 'binary' });
          
          const sheets = workbook.SheetNames;
          const parsedData: Record<string, any[]> = {};
          
          sheets.forEach(sheetName => {
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
            parsedData[sheetName] = jsonData;
          });
          
          const excelFile: ExcelFile = {
            id: crypto.randomUUID(),
            fileName: `file_${Date.now()}`,
            originalName: file.name,
            uploadedAt: new Date().toISOString(),
            userId: 'current-user',
            size: file.size,
            sheets,
            data: parsedData,
          };
          
          resolve(excelFile);
        } catch (error) {
          reject(new Error('Failed to parse Excel file'));
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsBinaryString(file);
    });
  }
  
  static getColumnHeaders(data: any[]): string[] {
    if (!data || data.length === 0) return [];
    return data[0] || [];
  }
  
  static getNumericColumns(data: any[]): string[] {
    if (!data || data.length < 2) return [];
    
    const headers = data[0] || [];
    const numericColumns: string[] = [];
    
    headers.forEach((header: string, index: number) => {
      const sampleValues = data.slice(1, 6).map(row => row[index]);
      const numericValues = sampleValues.filter(val => 
        val !== null && val !== undefined && !isNaN(Number(val))
      );
      
      if (numericValues.length > sampleValues.length * 0.6) {
        numericColumns.push(header);
      }
    });
    
    return numericColumns;
  }
  
  static convertToChartData(data: any[], xAxis: string, yAxis: string[]): any {
    if (!data || data.length < 2) return null;
    
    const headers = data[0];
    const xIndex = headers.indexOf(xAxis);
    const yIndices = yAxis.map(col => headers.indexOf(col));
    
    const chartData = {
      labels: [],
      datasets: []
    };
    
    // Get data rows (skip header)
    const dataRows = data.slice(1);
    
    chartData.labels = dataRows.map(row => row[xIndex]);
    
    yAxis.forEach((yCol, index) => {
      const yIndex = yIndices[index];
      chartData.datasets.push({
        label: yCol,
        data: dataRows.map(row => Number(row[yIndex]) || 0),
        backgroundColor: `hsla(${index * 60}, 70%, 60%, 0.6)`,
        borderColor: `hsla(${index * 60}, 70%, 50%, 1)`,
        borderWidth: 2,
      });
    });
    
    return chartData;
  }
}