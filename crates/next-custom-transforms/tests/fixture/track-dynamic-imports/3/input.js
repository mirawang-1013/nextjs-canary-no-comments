export default async function Page() {
  const { foo } = await import('some-module')
  
  $$trackDynamicImport__()
  return foo()
}

export function $$trackDynamicImport__() {}
