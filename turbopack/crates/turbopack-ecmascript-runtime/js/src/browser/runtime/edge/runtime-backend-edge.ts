







type ChunkRunner = {
  requiredChunks: Set<ChunkPath>
  chunkPath: ChunkPath
  runtimeModuleIds: ModuleId[]
}

let BACKEND: RuntimeBackend
;(() => {
  BACKEND = {
    
    
    
    
    registerChunk(chunkPath, params) {
      registeredChunks.add(chunkPath)
      instantiateDependentChunks(chunkPath)

      if (params == null) {
        return
      }

      if (params.otherChunks.length === 0) {
        
        
        instantiateRuntimeModules(params.runtimeModuleIds, chunkPath)
      } else {
        
        
        
        registerChunkRunner(
          chunkPath,
          params.otherChunks.filter((chunk) =>
            
            isJs(getChunkPath(chunk))
          ),
          params.runtimeModuleIds
        )
      }
    },

    loadChunkCached(_sourceType: SourceType, _chunkUrl: ChunkUrl) {
      throw new Error('chunk loading is not supported')
    },

    async loadWebAssembly(
      _sourceType: SourceType,
      _sourceData: SourceData,
      chunkPath: ChunkPath,
      edgeModule: () => WebAssembly.Module,
      imports: WebAssembly.Imports
    ): Promise<Exports> {
      const module = await loadEdgeWasm(chunkPath, edgeModule)

      return await WebAssembly.instantiate(module, imports)
    },

    async loadWebAssemblyModule(
      _sourceType: SourceType,
      _sourceData: SourceData,
      chunkPath: ChunkPath,
      edgeModule: () => WebAssembly.Module
    ): Promise<WebAssembly.Module> {
      return loadEdgeWasm(chunkPath, edgeModule)
    },
  }

  const registeredChunks: Set<ChunkPath> = new Set()
  const runners: Map<ChunkPath, Set<ChunkRunner>> = new Map()

  
  function registerChunkRunner(
    chunkPath: ChunkPath,
    otherChunks: ChunkData[],
    runtimeModuleIds: ModuleId[]
  ) {
    const requiredChunks: Set<ChunkPath> = new Set()
    const runner = {
      runtimeModuleIds,
      chunkPath,
      requiredChunks,
    }

    for (const otherChunkData of otherChunks) {
      const otherChunkPath = getChunkPath(otherChunkData)
      if (registeredChunks.has(otherChunkPath)) {
        continue
      }

      requiredChunks.add(otherChunkPath)
      let runnersForChunk = runners.get(otherChunkPath)
      if (runnersForChunk == null) {
        runnersForChunk = new Set()
        runners.set(otherChunkPath, runnersForChunk)
      }
      runnersForChunk.add(runner)
    }
    
    if (runner.requiredChunks.size === 0) {
      instantiateRuntimeModules(runner.runtimeModuleIds, runner.chunkPath)
    }
  }

  
  function instantiateDependentChunks(chunkPath: ChunkPath) {
    
    
    const runnersForChunk = runners.get(chunkPath)
    if (runnersForChunk != null) {
      for (const runner of runnersForChunk) {
        runner.requiredChunks.delete(chunkPath)

        if (runner.requiredChunks.size === 0) {
          instantiateRuntimeModules(runner.runtimeModuleIds, runner.chunkPath)
        }
      }
      runners.delete(chunkPath)
    }
  }

  
  function instantiateRuntimeModules(
    runtimeModuleIds: ModuleId[],
    chunkPath: ChunkPath
  ) {
    for (const moduleId of runtimeModuleIds) {
      getOrInstantiateRuntimeModule(chunkPath, moduleId)
    }
  }

  async function loadEdgeWasm(
    chunkPath: ChunkPath,
    edgeModule: () => WebAssembly.Module
  ): Promise<WebAssembly.Module> {
    let module
    try {
      module = edgeModule()
    } catch (_e) {}

    if (!module) {
      throw new Error(
        `dynamically loading WebAssembly is not supported in this runtime as global was not injected for chunk '${chunkPath}'`
      )
    }

    return module
  }
})()
