import { BaseClass } from './base';
export class MyClass extends BaseClass {
    static async foo() {
        
        super.foo();
        return fetch('https://example.com').then((res)=>res.json());
    }
    static async bar() {
        if (Math.random() > 0.5) {
            
            return [
                super.bar()
            ];
        }
        
        console.log(arguments);
        
        return this.foo();
    }
}
