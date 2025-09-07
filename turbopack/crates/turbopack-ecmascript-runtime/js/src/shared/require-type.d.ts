
declare var require: ((moduleId: ModuleId) => Exports) & {
  resolve: (
    moduleId: ModuleId,
    options?: {
      paths?: string[]
    }
  ) => ModuleId
}
