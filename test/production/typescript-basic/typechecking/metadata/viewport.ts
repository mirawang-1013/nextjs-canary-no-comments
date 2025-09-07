import type { Viewport } from 'next'

;() => {
  ;({
    width: undefined,
    height: undefined,
    initialScale: undefined,
    minimumScale: undefined,
    maximumScale: undefined,
    userScalable: undefined,
    viewportFit: undefined,
    interactiveWidget: undefined,
    themeColor: undefined,
    colorScheme: undefined,
  }) satisfies Viewport
  ;({
    themeColor: {
      color: '',
      media: undefined,
    },
  }) satisfies Viewport
}
