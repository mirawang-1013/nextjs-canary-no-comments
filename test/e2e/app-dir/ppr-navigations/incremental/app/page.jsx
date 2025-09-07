import { redirect } from 'next/navigation'
import { locales } from '../components/page'

export default () => {
  
  return redirect(`/${locales[0]}`)
}
