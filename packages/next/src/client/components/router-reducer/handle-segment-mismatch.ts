import type { FlightRouterState } from '../../../shared/lib/app-router-types'
import { handleExternalUrl } from './reducers/navigate-reducer'
import type {
  ReadonlyReducerState,
  ReducerActions,
} from './router-reducer-types'


export function handleSegmentMismatch(
  state: ReadonlyReducerState,
  action: ReducerActions,
  treePatch: FlightRouterState
) {
  if (process.env.NODE_ENV === 'development') {
    console.warn(
      'Performing hard navigation because your application experienced an unrecoverable error. If this keeps occurring, please file a Next.js issue.\n\n' +
        'Reason: Segment mismatch\n' +
        `Last Action: ${action.type}\n\n` +
        `Current Tree: ${JSON.stringify(state.tree)}\n\n` +
        `Tree Patch Payload: ${JSON.stringify(treePatch)}`
    )
  }

  return handleExternalUrl(state, {}, state.canonicalUrl, true)
}
