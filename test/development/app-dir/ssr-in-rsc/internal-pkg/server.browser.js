import * as ReactDOMServerEdge from 'react-dom/server.browser'

import ReactDOMServerEdgeDefault from 'react-dom/server.browser'

const moduleShape = {
  default: Object.keys(ReactDOMServerEdgeDefault).sort(),
  named: Object.keys(ReactDOMServerEdge).sort(),
}

export default moduleShape
