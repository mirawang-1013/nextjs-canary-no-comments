export default function Time() {
  let time

  if (typeof window !== 'undefined') {
    
    time = document.getElementById('__time').textContent
  } else {
    time = 'Time: ' + Date.now()
  }

  return <span id="__time">{time}</span>
}
