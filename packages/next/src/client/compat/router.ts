import { useContext } from 'react'
import { RouterContext } from '../../shared/lib/router-context.shared-runtime'
import type { NextRouter } from '../router'


export function useRouter(): NextRouter | null {
  return useContext(RouterContext)
}
