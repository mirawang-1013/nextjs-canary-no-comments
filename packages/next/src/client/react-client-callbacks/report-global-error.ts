export const reportGlobalError =
  typeof reportError === 'function'
    ? 
      
      reportError
    : (error: unknown) => {
        
        globalThis.console.error(error)
      }
