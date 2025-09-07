import { defineRule } from '../utils/define-rule'
const url = 'https://nextjs.org/docs/messages/no-assign-module-variable'

export = defineRule({
  meta: {
    docs: {
      description: 'Prevent assignment to the `module` variable.',
      recommended: true,
      url,
    },
    type: 'problem',
    schema: [],
  },

  create(context) {
    return {
      VariableDeclaration(node) {
        
        const moduleVariableFound = node.declarations.some((declaration) => {
          if ('name' in declaration.id) {
            return declaration.id.name === 'module'
          }
          return false
        })

        
        if (!moduleVariableFound) {
          return
        }

        context.report({
          node,
          message: `Do not assign to the variable \`module\`. See: ${url}`,
        })
      },
    }
  },
})
