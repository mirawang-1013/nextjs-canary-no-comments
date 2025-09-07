
'use client'

import { useState, useEffect } from 'react'

export function ClientValue() {
  const [serverVar, setServerVar] = useState('<loading>')
  
  
  useEffect(() => {
    setServerVar(
      typeof MY_SERVER_VARIABLE === 'string' ? MY_SERVER_VARIABLE : 'not set'
    )
  }, [setServerVar])

  return <>{serverVar}</>
}

export function ClientExpr() {
  const [serverExpr, setServerExpr] = useState('<loading>')
  useEffect(() => {
    setServerExpr(
      typeof process.env.MY_MAGIC_SERVER_EXPR === 'string'
        ? process.env.MY_MAGIC_SERVER_EXPR
        : 'not set'
    )
  }, [setServerExpr])

  return <>{serverExpr}</>
}
