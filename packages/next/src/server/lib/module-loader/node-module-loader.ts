import type { ModuleLoader } from './module-loader'


export class NodeModuleLoader implements ModuleLoader {
  public async load<M>(id: string): Promise<M> {
    if (process.env.NEXT_RUNTIME !== 'edge') {
      
      return await (process.env.NEXT_MINIMAL
        ? 
          __non_webpack_require__(id)
        : require(id))
    }

    throw new Error('NodeModuleLoader is not supported in edge runtime.')
  }
}
