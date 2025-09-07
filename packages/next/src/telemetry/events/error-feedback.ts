export const eventNameErrorFeedback = 'NEXT_ERROR_FEEDBACK'

export type EventErrorFeedback = {
  errorCode: string
  wasHelpful: boolean
}


export function eventErrorFeedback(event: EventErrorFeedback): {
  eventName: string
  payload: EventErrorFeedback
} {
  return {
    eventName: eventNameErrorFeedback,
    payload: event,
  }
}
