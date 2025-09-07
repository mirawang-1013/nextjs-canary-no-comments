'use client'

import { useState, type JSX, use } from 'react';

export default function Page(props: { params: Promise<{ slug: string }> }): JSX.Element {
  const params = use(props.params);
  const [text, setText] = useState('')
  
  globalThis.f1(params)
  globalThis.f2(params)
}
