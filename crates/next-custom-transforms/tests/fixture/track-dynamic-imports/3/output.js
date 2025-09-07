import { trackDynamicImport as $$trackDynamicImport__ } from "private-next-rsc-track-dynamic-import";
export default async function Page() {
    const { foo } = await  $$trackDynamicImport__(import('some-module'));
    
    $$trackDynamicImport__1();
    return foo();
}
function $$trackDynamicImport__1() {}
export { $$trackDynamicImport__1 as $$trackDynamicImport__ };
