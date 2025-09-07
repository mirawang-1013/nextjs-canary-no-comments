export const config = {
  runtime: 'edge',
}

console.log(performance.now())

export default function handler(req) {
  return Response.json({ text: 'hello world' })
}
