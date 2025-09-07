'use client'

import { useSelectedLayoutSegments } from 'next/navigation'

export default function Layout({ children }: { children: React.ReactNode }) {
  
  useSelectedLayoutSegments()
  return children
}

export const runtime = 'edge'
