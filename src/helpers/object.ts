/**
 * Search array object
 */
 export const searchObject = (key: string, value: string, array: any[]) => {
  const foundItems = [];

  for (let i=0; i < array.length; i++) {
    if (array[i][key] === value) {
        foundItems.push(array[i]);
    }
  }
  return foundItems;
}