import type { NextConfig } from 'next'


let foo: number = 'foo'

const nextConfig: NextConfig = {
  env: {
    foo,
  },
}

export default nextConfig
