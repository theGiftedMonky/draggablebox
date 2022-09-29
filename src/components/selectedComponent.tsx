import { useCallback, useMemo } from 'react';
import BarChart from './barChart';
import GaugeChart from './gaugeChart';

const components: { [index: string]: any } = {
  barChart: BarChart,
  gaugeChart: GaugeChart,
}

interface SelectedCompomentProps {
  name: string
}


const SelectedCompoment = ({ name }: SelectedCompomentProps): JSX.Element => {
  const Component = useMemo(() => {
    return components[name];
  }, [components, name]);

  

  return <Component />
}

export default SelectedCompoment;