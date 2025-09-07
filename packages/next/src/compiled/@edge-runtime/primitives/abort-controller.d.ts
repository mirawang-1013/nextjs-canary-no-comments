declare const AbortControllerConstructor: typeof AbortController

declare const DOMExceptionConstructor: typeof DOMException

declare var AbortSignal: {
  prototype: typeof AbortSignal
  new (): typeof AbortSignal
  
  timeout(milliseconds: number): AbortSignal
  
  abort(reason?: string): AbortSignal
}

export { AbortControllerConstructor as AbortController, AbortSignal, DOMExceptionConstructor as DOMException };
