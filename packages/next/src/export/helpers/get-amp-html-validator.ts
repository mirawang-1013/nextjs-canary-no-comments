import AmpHtmlValidator, {
  type Validator,
} from 'next/dist/compiled/amphtml-validator'

const instancePromises = new Map<string | undefined, Promise<Validator>>()


export function getAmpValidatorInstance(
  validatorPath: string | undefined
): Promise<Validator> {
  let promise = instancePromises.get(validatorPath)
  if (!promise) {
    
    promise = AmpHtmlValidator.getInstance(validatorPath)
    instancePromises.set(validatorPath, promise)
  }
  return promise
}

export function getBundledAmpValidatorFilepath() {
  return require.resolve(
    'next/dist/compiled/amphtml-validator/validator_wasm.js'
  )
}
