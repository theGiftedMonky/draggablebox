import { IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';

import '../styles/widget.scss';

const widgetNames: any = {
  'area-chart': 'Area Chart',
  'bar-chart': 'Bar Chart',
  'gauge-chart': 'Gauge Chart',
  'line-chart': 'Line Chart'
}

interface WidgetProps {
  id: any;
  onRemoveItem: any;
  Component: any;
  editable: boolean;
}

const Widget = ( {  id, Component, onRemoveItem, editable}: WidgetProps): JSX.Element => {
  
  return (
    <div className='widget'>      
      {
        editable ? (
          <div className='remove'>
            <IconButton onClick={() => onRemoveItem(id)}>
            <Close fontSize="small" />
          </IconButton>
          </div>
        ) : null
      }
      <h1>{widgetNames[id]}</h1>
      <Component />
    </div>
  )
}

export default Widget;