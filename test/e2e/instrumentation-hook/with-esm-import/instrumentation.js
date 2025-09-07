import * as mod from 'my-lib'

export function register() {
  console.log('register in instrumentation.js is running')
  
  if (process.env.DOESNT_EXIST_1234) mod.c()
}
