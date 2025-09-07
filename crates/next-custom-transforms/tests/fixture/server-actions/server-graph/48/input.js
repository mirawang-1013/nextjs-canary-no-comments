'use server'


export async function action(a, b, c) {
  return (
    <div>
      {a}
      {b}
      {c}
    </div>
  )
}


export default async function action2(a, b, ...c) {
  return (
    <div>
      {a}
      {b}
      {c}
    </div>
  )
}


export async function action3(a, b) {
  'use server'
  return (
    <div>
      {a}
      {b}
    </div>
  )
}


export async function cache(a, b) {
  'use cache'
  return (
    <div>
      {a}
      {b}
    </div>
  )
}
