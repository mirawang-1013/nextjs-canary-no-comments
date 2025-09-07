import { getReactConditionJson } from '../../lib/react-version'


console.log(
  'TEST_URL_DEPENDENCY',
  import(new URL('./style.css', import.meta.url).href)
)

export default async (_req) => {
  return Response.json(getReactConditionJson())
}

export const runtime = 'experimental-edge'
