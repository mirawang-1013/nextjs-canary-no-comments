import { cookies, type UnsafeUnwrappedCookies } from 'next/headers'



export default function () {
  const locale =
    (cookies() as unknown as UnsafeUnwrappedCookies).get('locale')?.value ??
    'en'

  return {
    locale,
  }
}
