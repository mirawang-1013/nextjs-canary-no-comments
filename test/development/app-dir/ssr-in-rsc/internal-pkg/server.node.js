import * as ReactDOMServerEdge from 'react-dom/server.node'

import ReactDOMServerEdgeDefault from 'react-dom/server.node'

const moduleShape = {
  default: Object.keys(ReactDOMServerEdgeDefault).sort(),
  named: Object.keys(ReactDOMServerEdge).sort(),
}

export default moduleShape
