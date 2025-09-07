import type { IncomingHttpHeaders } from 'node:http'

import { FLIGHT_HEADERS } from '../../client/components/app-router-headers'


export function stripFlightHeaders(headers: IncomingHttpHeaders) {
  for (const header of FLIGHT_HEADERS) {
    delete headers[header]
  }
}
