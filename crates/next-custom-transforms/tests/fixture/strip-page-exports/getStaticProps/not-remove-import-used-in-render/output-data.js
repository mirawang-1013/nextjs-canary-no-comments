import { Root, Children, JSXMemberExpression, AttributeValue, AttributeJSX, ValueInRender, ValueInEffect, UnusedInRender } from '../';
export async function getStaticProps() {
    return {
        props: {
            
            used: [
                
                Root.value,
                Children.value,
                AttributeValue.value,
                AttributeJSX.value,
                ValueInRender.value,
                ValueInEffect.value,
                JSXMemberExpression.value,
                
                UnusedInRender.value
            ]
        }
    };
}
