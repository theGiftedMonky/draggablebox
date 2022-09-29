// References: https://codesandbox.io/s/dg3tj?file=/src/Content.js:1008-1084

import { useState } from 'react';
import { Responsive, WidthProvider } from "react-grid-layout";
import BarChart from './widgets/barChart';
import GaugeChart from './widgets/gaugeChart';
import LineChart from './widgets/lineChart';
import Widget from './widget';

import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import '../styles/draggableBox.scss';
import { searchObject } from '../helpers/object';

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
  const [isEditable, setIsEditable] = useState(false);
  const [layouts, setLayouts] = useState(
    getFromLS("current") || initialLayouts
  );

  const onLayoutChange = (_: any, allLayouts: any) => {
    setLayouts(allLayouts);
  };

  const onLayoutSave = () => {
    saveToLS("default", layouts);
  };

  const toggleEditable = () => {
    // AutoSave Layout.
    if (isEditable) {      
      onLayoutSave();
    }
    setIsEditable(!isEditable);
  }

  const onRemoveItem = (itemId: string) => {
    const newItemList = items.filter((i: any) => i !== itemId);
    setItems(newItemList);
  }

  const handleAddWidget = () => {

  }

  return (
    <div className='draggableBox'>
      <button onClick={toggleEditable}>{isEditable ? 'Save Edit' : 'Edit' }</button>
      {
        isEditable ? (
          <>
              <button onClick={handleAddWidget}>Add Widget</button>
              <button onClick={onLayoutSave}>Save Layout</button>
          </>
        ) : null
      }
      
      <ResponsiveGridLayout
          className="layout"
          layouts={layouts}
          isDraggable={isEditable}
          isResizable={isEditable}
          onLayoutChange={onLayoutChange}
          breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
          cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        >       
          {
            items.map((key) => {
              const layoutConfig = searchObject('i', key, layouts.lg);
              if (layoutConfig.length ) {
                return (
                  <div
                    key={key}
                    className='widget item'
                    data-grid={{ w: 3, h: 2, x: 0, y: Infinity }}
                  >
                    <Widget
                      id={key}
                      Component={componentList[key]}
                      onRemoveItem={onRemoveItem}
                      editable={isEditable}
                    />
                  </div>
                )
              }
            })
          }
      </ResponsiveGridLayout>
    </div>
  )
}

export default DraggableBox;

function getFromLS(key: string) {
  let ls: any = {};
  if (localStorage) {
    try {
      const _storage = localStorage.getItem(key) as string;
      ls = JSON.parse(_storage) || {};
    } catch (e) {}
  }
  return ls['layout'];
}

function saveToLS(key: string, value: any) {
  if (localStorage) {
    localStorage[key] = JSON.stringify({
      'layout': value
    });

    localStorage['current'] = JSON.stringify({
      'layout': value
    });
  }
}
