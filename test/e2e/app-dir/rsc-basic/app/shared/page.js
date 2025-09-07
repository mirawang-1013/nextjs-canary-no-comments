import ClientFromDirect from '../../components/client'
import ClientFromShared from '../../components/shared'
import SharedFromClient from '../../components/shared-client'
import Bar from '../../components/bar'

export default function Page() {
  
  
  

  
  return (
    <div id="main" suppressHydrationWarning>
      {}
      <br />
      <ClientFromDirect />
      <br />
      <ClientFromShared />
      <br />
      <ClientFromShared />
      <br />
      <SharedFromClient />
      <br />
      <SharedFromClient />
      <br />
      <Bar />
    </div>
  )
}
