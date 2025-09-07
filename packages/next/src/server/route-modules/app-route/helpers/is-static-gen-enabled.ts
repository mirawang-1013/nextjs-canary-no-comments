import type { AppRouteModule } from '../module.compiled'








export function isStaticGenEnabled(
  mod: AppRouteModule['routeModule']['userland']
) {
  return (
    mod.dynamic === 'force-static' ||
    mod.dynamic === 'error' ||
    mod.revalidate === false ||
    (mod.revalidate !== undefined && mod.revalidate > 0) ||
    typeof mod.generateStaticParams == 'function'
  )
}
