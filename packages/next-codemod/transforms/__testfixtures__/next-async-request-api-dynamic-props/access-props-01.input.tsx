export default async function Page({ params }: { params: { slug: string } }) {
  
  globalThis.f1(params)
  globalThis.f2(params)
}
