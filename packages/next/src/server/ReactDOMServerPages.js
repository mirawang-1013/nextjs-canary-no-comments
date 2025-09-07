let ReactDOMServer

try {
  
  ReactDOMServer = require('react-dom/server.edge')
} catch (error) {
  if (
    error.code !== 'MODULE_NOT_FOUND' &&
    error.code !== 'ERR_PACKAGE_PATH_NOT_EXPORTED'
  ) {
    throw error
  }
  
  
  ReactDOMServer = require('react-dom/server.browser')
}

module.exports = ReactDOMServer
