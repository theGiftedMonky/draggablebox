// const widgetNames = {
//   a: 'Line Chart',
//   b: 'Gauge Chart',
//   c: 'Bar Chart',
// }

interface WidgetProps {
  // id: any,
  Component: any,
}

const Widget = ( {  Component}: WidgetProps): JSX.Element => {
  return (
    <div className='widget'>
      <Component />
    </div>
  )
}

export default Widget;