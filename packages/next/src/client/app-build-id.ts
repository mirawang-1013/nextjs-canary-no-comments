












let globalBuildId: string = ''

export function setAppBuildId(buildId: string) {
  globalBuildId = buildId
}

export function getAppBuildId(): string {
  return globalBuildId
}
