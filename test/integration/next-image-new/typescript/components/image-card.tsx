import React from 'react'
import Image, { ImageProps } from 'next/image'

type ImageCardProps = ImageProps & {
  id: string
  optional?: string
}


export function ImageCard(props: ImageCardProps) {
  return <Image {...props} width="400" height="400" />
}
