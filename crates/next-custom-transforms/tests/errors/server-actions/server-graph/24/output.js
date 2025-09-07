
export async function a() {
    
    this.foo();
    
    console.log(arguments);
    const b = async ()=>{
        
        this.foo();
        
        console.log(arguments);
    };
    function c() {
        
        this.foo();
        
        console.log(arguments);
        const d = ()=>{
            
            this.foo();
            
            console.log(arguments);
        };
        const e = async ()=>{
            
            this.foo();
            
            console.log(arguments);
        };
    }
}
