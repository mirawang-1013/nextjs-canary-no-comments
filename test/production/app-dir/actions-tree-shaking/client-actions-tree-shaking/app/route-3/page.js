'use client'

import { baz } from './barrel'

export default function Page() {
  
  if (1 + 1 === 3) {
    baz()
  }

  return <div>hi</div>
}
