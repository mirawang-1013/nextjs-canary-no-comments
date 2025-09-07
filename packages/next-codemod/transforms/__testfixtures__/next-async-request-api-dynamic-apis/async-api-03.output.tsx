
import { draftMode } from 'next/headers'

export default async function MyComponent() {
  (await draftMode()).enable()
}
