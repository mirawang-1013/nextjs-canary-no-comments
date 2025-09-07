import { Client } from './client'

export default function GlobalNotFound() {
  return (
    
    <html data-global-not-found="true">
      <body>
        <h1 id="global-error-title">global-not-found</h1>
        <Client />
      </body>
    </html>
  )
}
