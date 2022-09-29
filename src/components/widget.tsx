const widgetNames: any = {
  a: 'Line Chart',
  b: 'Gauge Chart',
  c: 'Bar Chart',
}

interface WidgetProps {
  id: any,
  Component: any,
}

const Widget = ( {  id, Component}: WidgetProps): JSX.Element => {
  
  return (
    <div className='widget'>
      <h1>{widgetNames[id]}</h1>
      <Component />
    </div>
  )
}

export default Widget;