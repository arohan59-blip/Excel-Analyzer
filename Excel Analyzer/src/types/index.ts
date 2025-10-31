export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface ExcelFile {
  id: string;
  fileName: string;
  originalName: string;
  uploadedAt: string;
  userId: string;
  size: number;
  sheets: string[];
  data: Record<string, any[]>;
}

export interface Chart {
  id: string;
  name: string;
  type: 'line' | 'bar' | 'scatter' | 'pie' | '3d-bar' | '3d-scatter';
  fileId: string;
  userId: string;
  config: ChartConfig;
  createdAt: string;
}

export interface ChartConfig {
  xAxis: string;
  yAxis: string | string[];
  sheet: string;
  title: string;
  theme: 'default' | 'dark' | 'colorful';
}

export interface AIInsight {
  id: string;
  fileId: string;
  summary: string;
  insights: string[];
  trends: string[];
  recommendations: string[];
  confidence: number;
  createdAt: string;
}

export interface UploadHistory {
  files: ExcelFile[];
  charts: Chart[];
  insights: AIInsight[];
}