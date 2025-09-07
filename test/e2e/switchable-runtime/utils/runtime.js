export default function Runtime() {
  let runtime

  if (typeof window !== 'undefined') {
    
    runtime = document.getElementById('__runtime').textContent
  } else {
    runtime =
      'Runtime: ' +
      (process.version ? `Node.js ${process.version}` : 'Edge/Browser')
  }

  return <span id="__runtime">{runtime}</span>
}
