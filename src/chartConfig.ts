import BarChart from './components/widgets/barChart';
import GaugeChart from './components/widgets/gaugeChart';
import LineChart from './components/widgets/lineChart';
import AreaChart from './components/widgets/areaChart';

export const chartNames: any = {
  'area-chart': 'Area Chart',
  'bar-chart': 'Bar Chart',
  'gauge-chart': 'Gauge Chart',
  'line-chart': 'Line Chart'
}

export const initialLayouts = {
  lg: [
    { w: 6, h: 3, x: 0, y: Infinity, i: "area-chart", moved: false, static: false },
    { w: 4, h: 3, x: 9, y: Infinity, i: "bar-chart", moved: false, static: false },
    { w: 2, h: 3, x: 6, y: Infinity, i: "gauge-chart", moved: false, static: false },
    { w: 6, h: 1, x: 6, y: Infinity, i: "line-chart", moved: false, static: false },
  ]
};

export const availableChartList = () => {
  return {
    'Area Chart': { w: 6, h: 3, x: 0, y: Infinity, i: "area-chart", moved: false, static: false },
    'Bar Chart': { w: 4, h: 3, x: 9, y: Infinity, i: "bar-chart", moved: false, static: false },
    'Gauge Chart': { w: 2, h: 3, x: 6, y: Infinity, i: "gauge-chart", moved: false, static: false },
    'Line Chart' : { w: 6, h: 1, x: 6, y: Infinity, i: "line-chart", moved: false, static: false },
  }
}

export const originalItems = ["area-chart", "bar-chart", "gauge-chart"];

export const componentList: any = {
  'area-chart': AreaChart,
  'bar-chart': BarChart,
  'gauge-chart': GaugeChart,
  'line-chart': LineChart,
};