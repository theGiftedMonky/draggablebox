// References: https://codesandbox.io/s/dg3tj?file=/src/Content.js:1008-1084
// https://react-grid-layout.github.io/react-grid-layout/examples/6-dynamic-add-remove.html

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Responsive, WidthProvider } from "react-grid-layout";
import { initialLayouts, originalItems, componentList, availableChartList } from '../chartConfig';
import Modal from '@mui/material/Modal';
import Widget from './widget';

import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import '../styles/draggableBox.scss';
import { searchObject } from '../helpers/object';

const ResponsiveGridLayout = WidthProvider(Responsive);

const DraggableBox = (): JSX.Element => {
  const [items, setItems] = useState(
    getFromLS("current-items", false) || originalItems
  );
  const [layouts, setLayouts] = useState(
    getFromLS("current") || initialLayouts
  );

  const [savedLayouts, setSavedLayouts] = useState<any[]>([]);
  const [isEditable, setIsEditable] = useState(false);
  const [open, setOpen] = useState(false);
  const inputRef: any = useRef();

  const chartList = useMemo(() => {
    return availableChartList();
  }, []);

  const itemsList = useMemo(() => {
    return items;
  }, [items]);

  const onLayoutChange = (_: any, allLayouts: any) => {
    setLayouts(allLayouts);
  };

  const onLayoutSave = () => {
    setOpen(true);
  };

  const toggleEditable = () => {
    const _isEditiable = isEditable;
    setIsEditable(!isEditable);
    if (_isEditiable) {
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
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
      saveToLS(`${value}-items`, items, false);
    }
    setOpen(false);
  }  

  const handlLoadSavedLayout = (e: any) => {
    const { dataset } = e.target;
    const { key, itemsKey } = dataset;
    
    // Load new layouts.
    const layouts = getFromLS(key);
    setLayouts(layouts);
    saveDefaultLS('current', {'layout': layouts});

    const _items = getFromLS(itemsKey, false);
    setItems(_items);
    saveDefaultLS('current-items', {'items': _items});
  }

  useEffect(() => {
    const layoutList = getAllLayouts();
    setSavedLayouts(layoutList);
  }, [open, layouts]);

  const handleAddWidget = useCallback((e: any) => {
    const { dataset } = e.target;
    const { layout, item } = dataset;
    const _layout = JSON.parse(layout);

    const baseItems = items;
    let baseLayouts = { ...layouts };

    baseItems.push(item);
    baseLayouts.lg.push(_layout);

    setItems(baseItems);
    setLayouts(baseLayouts);  
  }, [layouts, items]);
  
  return (
    <div className='draggableBox'>

      <section className='sidebar'>
        <div className='button-box'>
          <button onClick={toggleEditable}>{isEditable ? 'Save Edit' : 'Edit' }</button>
          {
            isEditable ? (
              <button onClick={onLayoutSave}>Save Layout</button>
            ) : null
          }
        </div>

        {
          savedLayouts.length && isEditable ? (
            <div className='saved-layout-list'>
              <h2>Saved Layouts</h2>
              {
                savedLayouts.map((layout: any, index: number) => {
                  return  (
                    <div
                      className='layout-item' 
                      key={index}
                      onClick={handlLoadSavedLayout}
                      data-key={layout}
                      data-items-key={`${layout}-items`}
                    >                  
                      {layout}
                    </div>
                  )
                })
              }
            </div>
          ) : null
        }
        
        {
          Object.keys(chartList).length && isEditable ? (
            <div className='available-charts'>
              <h2>Avaliable Charts</h2>
              {
                Object.keys(chartList).map((chart: any, index: number) => {
                  const list: any = chartList;
                  const _chart = list[chart];
                  const _itemId = _chart.i;
                  const inUse = items.indexOf(_itemId) !== -1;
                  const _class = inUse ? 'available-item disabled' : 'available-item';
                  return (
                    <div
                      className={_class}
                      key={index}
                      data-layout={JSON.stringify(_chart)}
                      data-item={_itemId}
                      onClick={handleAddWidget}
                    >
                      {chart}
                    </div>
                  )
                })
              }
            </div>
          ) : null
        }        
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
            items.map((key: any) => {
              const layoutConfig = searchObject('i', key, layouts.lg);
              if (layoutConfig.length ) {
                return (
                  <div
                    key={key}
                    className='widget item'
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

function getFromLS(key: string, isLayout: boolean | null = true): any {
  let ls: any = {};
  if (localStorage) {
    try {
      const _storage = localStorage.getItem(key) as string;
      ls = JSON.parse(_storage) || {};
    } catch (e) {}
  }

  let _result = Object.keys(ls).length ? ls : false;
  if (!_result) {
    return false;
  }

  if (isLayout === null) {
    return ls;
  }

  return isLayout ? ls.layout : ls.items;
}

function saveToLS(key: string, value: any, isLayout: boolean = true) {
  if (localStorage) {
    const _object = isLayout ? {'layout': value} : {'items': value};
    const _currentKey = isLayout ? 'current' : 'current-items';

    localStorage[key] = JSON.stringify(_object);
    saveDefaultLS(_currentKey, _object);
  }
}

function saveDefaultLS(currentKey: string, value: any) {
  localStorage[currentKey] = JSON.stringify(value);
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

function getAllItems(): any[] {
  const items: any[] = [];
  if (localStorage) {
    try {
      const _items = Object.keys(localStorage);
      for (let key in _items) {
        const _key = _items[key];
        if (_key !== 'current-items') {
          let storageValue: any = localStorage.getItem(_key);
          storageValue = JSON.parse(storageValue);
          if (storageValue.item) {
            items.push(_key);
          }
        }
      }
      
    } catch (e) {}
  }
  return items;
}