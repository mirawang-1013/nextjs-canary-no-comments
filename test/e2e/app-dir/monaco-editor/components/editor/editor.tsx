'use client'

import { RefObject, Suspense, use, useEffect, useRef } from 'react'




const maybeMonaco = typeof window === 'undefined' ? null : import('./monaco')

function LazyMonaco({
  editorRef,
}: {
  editorRef: RefObject<HTMLDivElement | null>
}) {
  const { monaco } = maybeMonaco === null ? {} : use(maybeMonaco)

  useEffect(() => {
    if (monaco && editorRef.current) {
      const monacoEditor = monaco.editor.create(editorRef.current, {
        value: "console.log('Hello, world!');",
        language: 'javascript',
        automaticLayout: true,
      })

      return () => {
        monacoEditor.dispose()
      }
    }
  }, [monaco, editorRef])

  return null
}

export function Editor() {
  const editorRef = useRef<HTMLDivElement>(null)
  return (
    <>
      <Suspense fallback="initalizing monaco">
        <LazyMonaco editorRef={editorRef} />
        <div id="editor" ref={editorRef} className="h-full" />
      </Suspense>
    </>
  )
}
