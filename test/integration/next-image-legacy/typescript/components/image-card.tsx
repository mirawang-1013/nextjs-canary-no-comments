import React from 'react'
import Image, { ImageProps } from 'next/legacy/image'

type ImageCardProps = ImageProps & {
  id: string
  optional?: string
}


export function ImageCard(props: ImageCardProps) {
  return <Image {...props} layout="fill" />
}
