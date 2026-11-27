// Flag based approach
  function throttle(fn, delay) {
    let shouldWait = false;

    return function (...args) {
      if (shouldWait) return;
      shouldWait = true;

      setTimeout(() => {
        shouldWait = false;
      }, delay);
    };
  }

  // Time bsed approach
  function throttle2(fn, delay) {
    let lastExcuted = 0;

    return function (...args) {
      const now = Date.now();

      if (now - lastExcuted >= delay) {
        fn(...args);
        lastExcuted = now;
      }
    };
  }