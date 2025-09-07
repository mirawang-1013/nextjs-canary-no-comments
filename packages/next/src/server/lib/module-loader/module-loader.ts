
export interface ModuleLoader {
  load<M = any>(id: string): Promise<M>
}
