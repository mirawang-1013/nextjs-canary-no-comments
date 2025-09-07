import { useEffect, useRef, useState } from 'react'


export function useMinimumLoadingTimeMultiple(
  isLoadingTrigger: boolean,
  interval = 750
) {
  const [isLoading, setIsLoading] = useState(false)
  const loadStartTimeRef = useRef<number | null>(null)
  const timeoutIdRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    
    if (timeoutIdRef.current) {
      clearTimeout(timeoutIdRef.current)
      timeoutIdRef.current = null
    }

    if (isLoadingTrigger) {
      
      if (loadStartTimeRef.current === null) {
        loadStartTimeRef.current = Date.now()
      }
      
      setIsLoading(true)
    } else {
      
      if (loadStartTimeRef.current === null) {
        
        setIsLoading(false)
      } else {
        
        const timeDiff = Date.now() - loadStartTimeRef.current

        
        const nextMultiple = interval * Math.ceil(timeDiff / interval)

        
        const remainingTime = nextMultiple - timeDiff

        if (remainingTime > 0) {
          
          timeoutIdRef.current = setTimeout(() => {
            setIsLoading(false)
            loadStartTimeRef.current = null
          }, remainingTime)
        } else {
          
          setIsLoading(false)
          loadStartTimeRef.current = null
        }
      }
    }

    
    return () => {
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current)
      }
    }
  }, [isLoadingTrigger, interval])

  return isLoading
}
