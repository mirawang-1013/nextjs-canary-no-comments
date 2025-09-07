



declare const enum HotUpdateStatus {
  idle = 'idle',
}

type HotUpdateStatusHandler = (status: HotUpdateStatus) => void

interface HotData {
  prevExports?: Exports
}



interface HotState {
  selfAccepted: boolean | Function
  selfDeclined: boolean
  selfInvalidated: boolean
  disposeHandlers: ((data: object) => void)[]
}

type AcceptErrorHandler = (
  err: Error,
  context: { moduleId: ModuleId; dependencyId: string | number }
) => void
type AcceptCallback = (outdatedDependencies: string[]) => void

interface AcceptFunction {
  
  (errorHandler?: AcceptErrorHandler): void

  
  (
    modules?: string | string[],
    callback?: AcceptCallback,
    errorHandler?: AcceptErrorHandler
  ): void
}

interface Hot {
  active: boolean
  data: HotData

  accept: AcceptFunction

  decline: (module?: string | string[]) => void

  dispose: (callback: (data: HotData) => void) => void

  addDisposeHandler: (callback: (data: object) => void) => void

  removeDisposeHandler: (callback: (data: object) => void) => void

  invalidate: () => void

  status: () => keyof typeof HotUpdateStatus
  addStatusHandler: (handler: HotUpdateStatusHandler) => void
  removeStatusHandler: (handler: HotUpdateStatusHandler) => void
  check: (autoApply: boolean) => Promise<any[] | null>
}



interface HotModule extends ModuleWithDirection {
  
  id: string
  hot: Hot
}
