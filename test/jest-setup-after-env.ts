import * as matchers from 'jest-extended'
expect.extend(matchers)



jest.setTimeout((process.platform === 'win32' ? 180 : 60) * 1000)


if (!Symbol.dispose) {
  Object.defineProperty(Symbol, 'dispose', {
    value: Symbol('Symbol.dispose'),
  })
}

if (!Symbol.asyncDispose) {
  Object.defineProperty(Symbol, 'asyncDispose', {
    value: Symbol('Symbol.asyncDispose'),
  })
}
