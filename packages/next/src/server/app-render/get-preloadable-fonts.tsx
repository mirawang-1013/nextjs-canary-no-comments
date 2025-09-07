import type { NextFontManifest } from '../../build/webpack/plugins/next-font-manifest-plugin'
import type { DeepReadonly } from '../../shared/lib/deep-readonly'


export function getPreloadableFonts(
  nextFontManifest: DeepReadonly<NextFontManifest> | undefined,
  filePath: string | undefined,
  injectedFontPreloadTags: Set<string>
): string[] | null {
  if (!nextFontManifest || !filePath) {
    return null
  }
  const filepathWithoutExtension = filePath.replace(/\.[^.]+$/, '')
  const fontFiles = new Set<string>()
  let foundFontUsage = false

  const preloadedFontFiles = nextFontManifest.app[filepathWithoutExtension]
  if (preloadedFontFiles) {
    foundFontUsage = true
    for (const fontFile of preloadedFontFiles) {
      if (!injectedFontPreloadTags.has(fontFile)) {
        fontFiles.add(fontFile)
        injectedFontPreloadTags.add(fontFile)
      }
    }
  }

  if (fontFiles.size) {
    return [...fontFiles].sort()
  } else if (foundFontUsage && injectedFontPreloadTags.size === 0) {
    return []
  } else {
    return null
  }
}
