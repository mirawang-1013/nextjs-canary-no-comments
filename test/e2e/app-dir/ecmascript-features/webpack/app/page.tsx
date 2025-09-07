'use client'

import { abc } from './export-as'
import json from './file.json' with { type: 'json' }

class ClassWithPrivate {
  #privateField
  #privateFieldWithInitializer = 11

  #privateMethod() {
    this.#privateField = 10
  }

  static #privateStaticFieldWithInitializer = 12

  static #privateStaticMethod() {
    return this.#privateStaticFieldWithInitializer
  }

  constructor() {
    this.#privateMethod()
  }

  getPrivateField() {
    return this.#privateField
  }
  getPrivateFieldWithInitializer() {
    return this.#privateFieldWithInitializer
  }
  getPrivateStaticFieldWithInitializer() {
    return ClassWithPrivate.#privateStaticFieldWithInitializer
  }
  getPrivateStaticMethod() {
    return ClassWithPrivate.#privateStaticMethod()
  }
  isPrivateMethodAvailable() {
    return #privateField in this
  }
}




export default function Page() {
  const instance = new ClassWithPrivate()

  return (
    <>
      <h1>Ecmascript features test</h1>
      <pre id="values-to-check">
        {JSON.stringify(
          {
            privateField: instance.getPrivateField(),
            privateFieldWithInitializer:
              instance.getPrivateFieldWithInitializer(),
            privateStaticFieldWithInitializer:
              instance.getPrivateStaticFieldWithInitializer(),
            privateStaticMethod: instance.getPrivateStaticMethod(),
            privateMethodInThis: instance.isPrivateMethodAvailable(),
            exportAs: abc,
            importWith: json.message,
            
            
          },
          null,
          2
        )}
      </pre>
    </>
  )
}
