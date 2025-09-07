import {
  getHydrationWarningType,
  isHydrationError as isReact18HydrationError,
  isHydrationWarning as isReact18HydrationWarning,
} from '../../shared/react-18-hydration-error'
import {
  isHydrationError as isReact19HydrationError,
  isErrorMessageWithComponentStackDiff as isReact19HydrationWarning,
} from '../../shared/react-19-hydration-error'
import type { HydrationErrorState } from '../../shared/hydration-error'




let hydrationErrorState: HydrationErrorState = {}

const squashedHydrationErrorDetails = new WeakMap<Error, HydrationErrorState>()

export function getSquashedHydrationErrorDetails(
  error: Error
): HydrationErrorState | null {
  return squashedHydrationErrorDetails.has(error)
    ? squashedHydrationErrorDetails.get(error)!
    : null
}

export function attachHydrationErrorState(error: Error) {
  if (!isReact18HydrationError(error) && !isReact19HydrationError(error)) {
    return
  }

  let parsedHydrationErrorState: typeof hydrationErrorState = {}

  
  
  if (hydrationErrorState.warning) {
    
    
    parsedHydrationErrorState = {
      
      ...hydrationErrorState,
    }

    
    
    
    if (hydrationErrorState.reactOutputComponentDiff) {
      parsedHydrationErrorState.reactOutputComponentDiff =
        hydrationErrorState.reactOutputComponentDiff
    }

    squashedHydrationErrorDetails.set(error, parsedHydrationErrorState)
  }
}



export function storeHydrationErrorStateFromConsoleArgs(...args: any[]) {
  let [message, firstContent, secondContent, ...rest] = args
  if (isReact18HydrationWarning(message)) {
    
    
    
    
    if (args.length === 3) {
      secondContent = ''
    }

    const warning = message
      .replace(/Warning: /, '')
      .replace('%s', firstContent)
      .replace('%s', secondContent)
      
      .replace(/%s/g, '')

    const lastArg = (rest[rest.length - 1] || '').trim()

    hydrationErrorState.reactOutputComponentDiff = generateHydrationDiffReact18(
      message,
      firstContent,
      secondContent,
      lastArg
    )

    hydrationErrorState.warning = warning
  } else if (isReact19HydrationWarning(message)) {
    
    
    
    
    if (args.length === 3) {
      secondContent = ''
    }

    const warning = message
      .replace('%s', firstContent)
      .replace('%s', secondContent)
      
      .replace(/%s/g, '')

    const lastArg = (args[args.length - 1] || '').trim()

    hydrationErrorState.reactOutputComponentDiff = lastArg
    hydrationErrorState.warning = warning
  }
}


function generateHydrationDiffReact18(
  message: string,
  firstContent: string,
  secondContent: string,
  lastArg: string
) {
  const componentStack = lastArg
  let firstIndex = -1
  let secondIndex = -1
  const hydrationWarningType = getHydrationWarningType(message)

  
  const components = componentStack
    .split('\n')
    
    .map((line: string, index: number) => {
      
      line = line.trim()
      
      
      const [, component, location] = /at (\w+)( \((.*)\))?/.exec(line) || []
      
      if (!location) {
        if (component === firstContent && firstIndex === -1) {
          firstIndex = index
        } else if (component === secondContent && secondIndex === -1) {
          secondIndex = index
        }
      }
      return location ? '' : component
    })
    .filter(Boolean)
    .reverse()

  let diff = ''
  for (let i = 0; i < components.length; i++) {
    const component = components[i]
    const matchFirstContent =
      hydrationWarningType === 'tag' && i === components.length - firstIndex - 1
    const matchSecondContent =
      hydrationWarningType === 'tag' &&
      i === components.length - secondIndex - 1
    if (matchFirstContent || matchSecondContent) {
      const spaces = ' '.repeat(Math.max(i * 2 - 2, 0) + 2)
      diff += `> ${spaces}<${component}>\n`
    } else {
      const spaces = ' '.repeat(i * 2 + 2)
      diff += `${spaces}<${component}>\n`
    }
  }
  if (hydrationWarningType === 'text') {
    const spaces = ' '.repeat(components.length * 2)
    diff += `+ ${spaces}"${firstContent}"\n`
    diff += `- ${spaces}"${secondContent}"\n`
  } else if (hydrationWarningType === 'text-in-tag') {
    const spaces = ' '.repeat(components.length * 2)
    diff += `> ${spaces}<${secondContent}>\n`
    diff += `>   ${spaces}"${firstContent}"\n`
  }
  return diff
}
