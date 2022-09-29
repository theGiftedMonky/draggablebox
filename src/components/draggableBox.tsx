// References: https://codesandbox.io/s/dg3tj?file=/src/Content.js:1008-1084

import { useEffect, useRef, useState } from 'react';
import { Responsive, WidthProvider } from "react-grid-layout";
import Modal from '@mui/material/Modal';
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
  const [savedLayouts, setSavedLayouts] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [layouts, setLayouts] = useState(
    getFromLS("current") || initialLayouts
  );
  const inputRef: any = useRef();

  const onLayoutChange = (_: any, allLayouts: any) => {
    setLayouts(allLayouts);
  };

  const onLayoutSave = () => {
    setOpen(true);
  };

  const toggleEditable = () => {
    setIsEditable(!isEditable);
  }

  const onRemoveItem = (itemId: string) => {
    const newItemList = items.filter((i: any) => i !== itemId);
    setItems(newItemList);
  }

  const handleModalClose = () => setOpen(false);
  const handleNewLayoutSave = () => {
    const { value } = inputRef.current;
    if (value.length) {
      saveToLS(value, layouts);
    }
    setOpen(false);
  }

  const handleAddWidget = () => {

  }

  const handlLoadSavedLayout = (e: any) => {
    const { dataset } = e.target;
    const { key } = dataset;
    const layouts = getFromLS(key);
    setLayouts(layouts);
  }

  useEffect(() => {
    const layoutList = getAllLayouts();
    setSavedLayouts(layoutList);
  }, [open]);

  return (
    <div className='draggableBox'>
    
      <section className='sidebar'>
        <div className='button-box'>
          <button onClick={toggleEditable}>{isEditable ? 'Save Edit' : 'Edit' }</button>
          {
            isEditable ? (
              <>
                  <button onClick={handleAddWidget}>Add Widget</button>
                  <button onClick={onLayoutSave}>Save Layout</button>
              </>
            ) : null
          }
        </div>
        <div className='saved-layout-list'>
          <h2>Your Saved Layouts</h2>
          {
            savedLayouts.map((layout: any, index: number) => {
              return  (
                <div
                  className='layout-item' 
                  key={index}
                  onClick={handlLoadSavedLayout}
                  data-key={layout}
                >                  
                  {layout}
                </div>
              )
            })
          }
        </div>
      </section>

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

      <Modal
        open={open}
        onClose={handleModalClose}
        className='saveLayout'
      >
        <fieldset>
          <label htmlFor='layout-name'>Save Layout</label>
          <input
            name="layout-name"
            id='layout-name'
            className='layout-name'
            placeholder='Layout Name'
            ref={inputRef}
          />
          <button onClick={handleNewLayoutSave}>Save Layout</button>
        </fieldset>
      </Modal>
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

function getAllLayouts(): any[] {
  const layouts: any[] = [];
  if (localStorage) {
    try {
      const items = Object.keys(localStorage);
      for (let key in items) {
        const _key = items[key];
        if (_key !== 'current') {
          let storageValue: any = localStorage.getItem(_key);
          storageValue = JSON.parse(storageValue);
          if (storageValue.layout) {
            layouts.push(_key);
          }
        }
      }
      
    } catch (e) {}
  }
  return layouts;
}