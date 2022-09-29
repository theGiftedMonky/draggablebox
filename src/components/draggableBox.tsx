import { useState } from 'react';
import { Responsive, WidthProvider } from "react-grid-layout";
import { withSize } from "react-sizeme";
import BarChart from './barChart';
import GaugeChart from './gaugeChart';
import LineChart from './lineChart';
import Widget from './widget';

import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import '../styles/draggableBox.scss';

const ResponsiveGridLayout = WidthProvider(Responsive);

const originalItems = ["a", "b", "c"];

const initialLayouts = {
  lg: [
    { w: 6, h: 4, x: 0, y: 0, i: "a", moved: false, static: false },
    { w: 3, h: 3, x: 9, y: 0, i: "b", moved: false, static: false },
    { w: 3, h: 3, x: 6, y: 0, i: "c", moved: false, static: false },
  ]
};

const componentList: any = {
  a: LineChart,
  b: GaugeChart,
  c: BarChart,
};

const DraggableBox = (): JSX.Element => {

  const [items, setItems] = useState(originalItems);
  const [layouts, setLayouts] = useState(
    getFromLS("layouts") || initialLayouts
  );

  const onLayoutChange = (_: any, allLayouts: any) => {
    setLayouts(allLayouts);
  };

  const onLayoutSave = () => {
    saveToLS("layouts", layouts);
  };

  const handleAddWidget = () => {

  }

  return (
    <div className='draggableBox'>
      <button onClick={handleAddWidget}>Add Widget</button>
      <button onClick={onLayoutSave}>Save Layout</button>
      <ResponsiveGridLayout
          className="layout"
          layouts={layouts}
          onLayoutChange={onLayoutChange}
          breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
          cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        >       
          {
            items.map((key) => {
              return (
                <div
                  key={key}
                  className='widget item'
                  data-grid={{ w: 3, h: 2, x: 0, y: Infinity }}
                >
                  <Widget Component={componentList[key]} />
                </div>
              )
            })
          }
      </ResponsiveGridLayout>
    </div>
  )
}

// export default withSize({refreshMode: 'debounce', refreshRate: 60})(DraggableBox);
export default DraggableBox

function getFromLS(key: string) {
  let ls: any = {};
  if (localStorage) {
    try {
      const _storage = localStorage.getItem("rgl-8") as string;
      ls = JSON.parse(_storage) || {};
    } catch (e) {}
  }
  return ls[key];
}

function saveToLS(key: string, value: any) {
  if (localStorage) {
    global.localStorage.setItem(
      "rgl-8",
      JSON.stringify({
        [key]: value
      })
    );
  }
}
