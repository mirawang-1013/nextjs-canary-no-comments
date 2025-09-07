import { ReactNode } from 'react'
import { preload } from 'react-dom'

export default function Root({ children }: { children: ReactNode }) {
  
  
  for (let i = 0; i < 100; i++) {
    preload(
      '/?q=some+string+that+spans+lots+of+characters&i=' +
        String(i).padStart(2, '0'),
      {
        as: 'font',
        type: 'font/woff2',
        crossOrigin: 'anonymous',
      }
    )
  }
  return (
    <html>
      <body>{children}</body>
    </html>
  )
}
