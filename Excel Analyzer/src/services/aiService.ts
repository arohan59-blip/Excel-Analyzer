import { ExcelFile, AIInsight } from '../types';

export class AIService {
  private static readonly API_URL = 'https://api.openai.com/v1/chat/completions';
  
  static async generateInsights(file: ExcelFile): Promise<AIInsight> {
    // Mock implementation - replace with actual OpenAI API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockInsight: AIInsight = {
          id: crypto.randomUUID(),
          fileId: file.id,
          summary: this.generateMockSummary(file),
          insights: this.generateMockInsights(file),
          trends: this.generateMockTrends(file),
          recommendations: this.generateMockRecommendations(file),
          confidence: 0.85,
          createdAt: new Date().toISOString(),
        };
        resolve(mockInsight);
      }, 2000);
    });
  }

  private static generateMockSummary(file: ExcelFile): string {
    const totalRows = Object.values(file.data).reduce((sum, sheet) => sum + sheet.length - 1, 0);
    return `Analysis of ${file.originalName}: Contains ${file.sheets.length} sheet(s) with ${totalRows} total data rows. The dataset appears to contain structured business data suitable for trend analysis and reporting.`;
  }

  private static generateMockInsights(file: ExcelFile): string[] {
    return [
      'Data distribution shows strong seasonal patterns',
      'Multiple correlation opportunities identified between numeric columns',
      'Missing data points are minimal (< 5% of total records)',
      'Data quality is high with consistent formatting',
      'Time series data suggests growth trends in key metrics'
    ];
  }

  private static generateMockTrends(file: ExcelFile): string[] {
    return [
      'Upward trend detected in primary metrics (confidence: 78%)',
      'Cyclical patterns observed in monthly data',
      'Strong correlation between related categories',
      'Peak performance periods align with expected seasonal factors'
    ];
  }

  private static generateMockRecommendations(file: ExcelFile): string[] {
    return [
      'Consider creating time-series visualizations for trend analysis',
      'Implement comparative charts between key categories',
      'Focus dashboard on high-variance metrics for monitoring',
      'Set up automated alerts for significant deviations'
    ];
  }

  // Real implementation would use OpenAI API
  static async callOpenAI(prompt: string): Promise<string> {
    // This would be the actual implementation
    const response = await fetch(this.API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1000,
      }),
    });

    const data = await response.json();
    return data.choices[0].message.content;
  }
}