 import { registerServerReference } from "private-next-rsc-server-reference";
import { encryptActionBoundArgs, decryptActionBoundArgs } from "private-next-rsc-action-encryption";
import { db } from 'database';
export const createItem = async (title)=>{
    return new Promise((resolve, reject)=>{
        db.serialize(()=>{
            db.run(`INSERT INTO items (title) VALUES ($title)`, {
                $title: title
            }, function() {
                
                const [err] = arguments;
                if (err) {
                    reject(err);
                }
                
                resolve(this.lastID);
            });
        });
    });
};
export async function test() {
    const MyClass = class {
        x = 1;
        foo() {
            
            return this.x;
        }
        bar = ()=>{
            
            return this.x;
        };
    };
    const myObj = new MyClass();
    return myObj.foo() + myObj.bar();
}
import { ensureServerEntryExports } from "private-next-rsc-action-validate";
ensureServerEntryExports([
    createItem,
    test
]);
registerServerReference(createItem, "7f7a40999f9833d2bb66a82d6a20a7f2a7810315f8", null);
registerServerReference(test, "00b98e10c56c1bee7af6ff753c91a4c70ab0419f0a", null);
