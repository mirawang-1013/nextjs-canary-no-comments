import * as ReactDOMServerEdge from 'react-dom/server.edge'

import ReactDOMServerEdgeDefault from 'react-dom/server.edge'

export default function Page() {
  return (
    <pre>
      {JSON.stringify(
        {
          default: Object.keys(ReactDOMServerEdgeDefault).sort(),
          named: Object.keys(ReactDOMServerEdge).sort(),
        },
        null,
        2
      )}
    </pre>
  )
}
