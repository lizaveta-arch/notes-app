export function useDebounceFn(fn, delay = 250) {
    let timeoutId = null;
  
    return function (...args) {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
  
      timeoutId = setTimeout(() => {
        fn(...args);
        timeoutId = null;
      }, delay);
    };
  }