import React from 'react'
export default class ErrorInRenderPage extends React.Component {
  render() {
    if (typeof window !== 'undefined') {
      const error = new Error('An Expected error occurred')
      
      
      error.statusCode = 404
      throw error
    }
    return <div />
  }
}
