






const safeCallbackQueue = (callback: () => void) => {
  if (window.requestAnimationFrame && window.self === window.top) {
    window.requestAnimationFrame(callback)
  } else {
    window.setTimeout(callback)
  }
}




export function displayContent(): Promise<void> {
  return new Promise((resolve) => {
    safeCallbackQueue(function () {
      for (
        var x = document.querySelectorAll('[data-next-hide-fouc]'),
          i = x.length;
        i--;

      ) {
        x[i].parentNode!.removeChild(x[i])
      }
      resolve()
    })
  })
}
