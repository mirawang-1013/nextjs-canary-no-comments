



import { HTMLStencilElement, JSXBase } from "@stencil/core/internal";

export namespace Components {
  interface MyComponent {
    
    first: string;
    
    last: string;
    
    middle: string;
  }
}

declare global {
  interface HTMLMyComponentElement
    extends Components.MyComponent,
      HTMLStencilElement {}
  var HTMLMyComponentElement: {
    prototype: HTMLMyComponentElement;
    new (): HTMLMyComponentElement;
  };
  interface HTMLElementTagNameMap {
    "my-component": HTMLMyComponentElement;
  }
}

declare namespace LocalJSX {
  interface MyComponent {
    
    first?: string;
    
    last?: string;
    
    middle?: string;
  }

  interface IntrinsicElements {
    "my-component": MyComponent;
  }
}

export { LocalJSX as JSX };

declare module "@stencil/core" {
  export namespace JSX {
    interface IntrinsicElements {
      "my-component": LocalJSX.MyComponent &
        JSXBase.HTMLAttributes<HTMLMyComponentElement>;
    }
  }
}
