export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  
  globalThis.f1(params)
  globalThis.f2(params)
}
