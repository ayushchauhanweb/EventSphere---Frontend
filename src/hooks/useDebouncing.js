// function searchEvent(query) {
//   console.log("Searching...", query);
// }

import { useEffect, useState } from "react";

// function debounce(fn, delay) {
//   let timer;
//   return function abc(...args) {
//     clearTimeout(timer)
//     timer = setTimeout(() => {
//       fn(...args);
//     }, delay);
//   };
// }

// const debounceSearch = debounce(searchEvent, 300);

// debounceSearch("r");
// debounceSearch("re");
// debounceSearch("rea");
// debounceSearch("reac");
// debounceSearch("react");

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
