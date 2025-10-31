import React, { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Scatter, Pie } from 'react-chartjs-2';
import { Download, Settings, RefreshCw } from 'lucide-react';
import { RootState } from '../../store';
import { ExcelService } from '../../services/excelService';
import { ChartService } from '../../services/chartService';
import { addChart } from '../../store/slices/chartSlice';
import { Chart, ChartConfig } from '../../types';
import { toast } from 'react-toastify';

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

const ChartGenerator: React.FC = () => {
  const dispatch = useDispatch();
  const { currentFile } = useSelector((state: RootState) => state.data);
  const { user } = useSelector((state: RootState) => state.auth);
  const chartRef = useRef<any>(null);

  const [config, setConfig] = useState<ChartConfig>({
    xAxis: '',
    yAxis: [],
    sheet: '',
    title: 'My Chart',
    theme: 'default',
  });
  const [chartType, setChartType] = useState<'line' | 'bar' | 'scatter' | 'pie'>('line');
  const [chartData, setChartData] = useState<any>(null);

  if (!currentFile) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Settings className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-medium text-gray-900 mb-2">No File Selected</h3>
        <p className="text-gray-600">Please upload an Excel file to start creating charts.</p>
      </div>
    );
  }

  const currentSheet = config.sheet || currentFile.sheets[0];
  const sheetData = currentFile.data[currentSheet] || [];
  const headers = ExcelService.getColumnHeaders(sheetData);
  const numericColumns = ExcelService.getNumericColumns(sheetData);

  const generateChart = () => {
    if (!config.xAxis || !config.yAxis.length) {
      toast.error('Please select X and Y axes');
      return;
    }

    const data = ExcelService.convertToChartData(sheetData, config.xAxis, Array.isArray(config.yAxis) ? config.yAxis : [config.yAxis]);
    
    if (data) {
      setChartData(data);
      
      const newChart: Chart = {
        id: ChartService.generateChartId(),
        name: config.title,
        type: chartType,
        fileId: currentFile.id,
        userId: user?.id || '',
        config,
        createdAt: new Date().toISOString(),
      };
      
      dispatch(addChart(newChart));
      toast.success('Chart generated successfully!');
    } else {
      toast.error('Failed to generate chart data');
    }
  };

  const downloadChart = () => {
    if (chartRef.current && chartRef.current.canvas) {
      ChartService.downloadChart(chartRef.current.canvas, config.title);
      toast.success('Chart downloaded successfully!');
    }
  };

  const renderChart = () => {
    if (!chartData) return null;

    const options = ChartService.getChartOptions(chartType, config);

    switch (chartType) {
      case 'line':
        return <Line ref={chartRef} data={chartData} options={options} />;
      case 'bar':
        return <Bar ref={chartRef} data={chartData} options={options} />;
      case 'scatter':
        return <Scatter ref={chartRef} data={chartData} options={options} />;
      case 'pie':
        return <Pie ref={chartRef} data={chartData} options={options} />;
      default:
        return <Line ref={chartRef} data={chartData} options={options} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Chart Generator</h2>
        <p className="text-gray-600">
          Configure your chart settings and generate interactive visualizations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 backdrop-blur-md rounded-2xl border border-gray-200/50 p-6 shadow-lg"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Chart Configuration</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Chart Title
              </label>
              <input
                type="text"
                value={config.title}
                onChange={(e) => setConfig({ ...config, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter chart title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sheet
              </label>
              <select
                value={config.sheet}
                onChange={(e) => setConfig({ ...config, sheet: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {currentFile.sheets.map((sheet) => (
                  <option key={sheet} value={sheet}>{sheet}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Chart Type
              </label>
              <select
                value={chartType}
                onChange={(e) => setChartType(e.target.value as any)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="line">Line Chart</option>
                <option value="bar">Bar Chart</option>
                <option value="scatter">Scatter Plot</option>
                <option value="pie">Pie Chart</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                X-Axis
              </label>
              <select
                value={config.xAxis}
                onChange={(e) => setConfig({ ...config, xAxis: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select X-Axis</option>
                {headers.map((header) => (
                  <option key={header} value={header}>{header}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Y-Axis (Numeric Columns)
              </label>
              <select
                multiple
                value={Array.isArray(config.yAxis) ? config.yAxis : [config.yAxis]}
                onChange={(e) => {
                  const values = Array.from(e.target.selectedOptions, option => option.value);
                  setConfig({ ...config, yAxis: values });
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                size={4}
              >
                {numericColumns.map((column) => (
                  <option key={column} value={column}>{column}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple</p>
            </div>

            <button
              onClick={generateChart}
              className="w-full flex items-center justify-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Generate Chart
            </button>
          </div>
        </motion.div>

        {/* Chart Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-white/80 backdrop-blur-md rounded-2xl border border-gray-200/50 p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Chart Preview</h3>
            {chartData && (
              <button
                onClick={downloadChart}
                className="flex items-center px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PNG
              </button>
            )}
          </div>

          <div className="h-96 w-full">
            {chartData ? (
              renderChart()
            ) : (
              <div className="h-full flex items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <Settings className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Configure settings and generate your chart</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Data Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/80 backdrop-blur-md rounded-2xl border border-gray-200/50 p-6 shadow-lg"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Preview</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                {headers.slice(0, 6).map((header, index) => (
                  <th key={index} className="text-left py-2 px-3 font-medium text-gray-700">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sheetData.slice(1, 6).map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-gray-100">
                  {row.slice(0, 6).map((cell: any, cellIndex: number) => (
                    <td key={cellIndex} className="py-2 px-3 text-gray-600">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default ChartGenerator;