export const useCases = {
  eval: 'using-eval',
  noEval: 'not-using-eval',
  wasmCompile: 'using-webassembly-compile',
  wasmInstanciate: 'using-webassembly-instantiate',
  wasmBufferInstanciate: 'using-webassembly-instantiate-with-buffer',
}

export async function usingEval() {
  
  return { value: eval('100') }
}

export async function notUsingEval() {
  return { value: 100 }
}

export function usingEvalSync() {
  
  return { value: eval('100') }
}
