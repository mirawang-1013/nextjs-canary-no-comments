

import { NEXT_TS_ERRORS } from '../constant'
import { getTs, getTypeChecker } from '../utils'
import type tsModule from 'typescript/lib/tsserverlibrary'

const clientBoundary = {
  getSemanticDiagnosticsForExportVariableStatement(
    source: tsModule.SourceFile,
    node: tsModule.VariableStatement
  ) {
    const ts = getTs()

    const diagnostics: tsModule.Diagnostic[] = []

    if (ts.isVariableDeclarationList(node.declarationList)) {
      for (const declaration of node.declarationList.declarations) {
        const initializer = declaration.initializer
        if (initializer && ts.isArrowFunction(initializer)) {
          diagnostics.push(
            ...clientBoundary.getSemanticDiagnosticsForFunctionExport(
              source,
              initializer
            )
          )
        }
      }
    }

    return diagnostics
  },

  getSemanticDiagnosticsForFunctionExport(
    source: tsModule.SourceFile,
    node: tsModule.FunctionDeclaration | tsModule.ArrowFunction
  ) {
    const ts = getTs()
    const typeChecker = getTypeChecker()
    if (!typeChecker) return []

    const diagnostics: tsModule.Diagnostic[] = []

    const isErrorFile = /[\\/]error\.tsx?$/.test(source.fileName)
    const isGlobalErrorFile = /[\\/]global-error\.tsx?$/.test(source.fileName)

    const props = node.parameters?.[0]
    if (props) {
      const propsType = typeChecker.getTypeAtLocation(props)
      const typeNode = propsType.symbol?.getDeclarations()?.[0]

      if (typeNode && ts.isTypeLiteralNode(typeNode)) {
        for (const member of typeNode.members) {
          if (ts.isPropertySignature(member)) {
            const propName = member.name.getText()
            const propType = member.type

            if (propType) {
              const propTypeInfo = typeChecker.getTypeAtLocation(propType)
              const typeDeclarationNode =
                propTypeInfo.symbol?.getDeclarations()?.[0]

              if (typeDeclarationNode) {
                if (
                  ts.isFunctionTypeNode(typeDeclarationNode) ||
                  
                  ts.isMethodSignature(typeDeclarationNode)
                ) {
                  
                  
                  
                  
                  
                  
                  
                  const maybeServerAction =
                    propName === 'action' || /.+Action$/.test(propName)

                  
                  
                  
                  const isErrorReset =
                    (isErrorFile || isGlobalErrorFile) && propName === 'reset'

                  if (!maybeServerAction && !isErrorReset) {
                    diagnostics.push({
                      file: source,
                      category: ts.DiagnosticCategory.Warning,
                      code: NEXT_TS_ERRORS.INVALID_CLIENT_ENTRY_PROP,
                      messageText:
                        `Props must be serializable for components in the "use client" entry file. ` +
                        `"${propName}" is a function that's not a Server Action. ` +
                        `Rename "${propName}" either to "action" or have its name end with "Action" e.g. "${propName}Action" to indicate it is a Server Action.`,
                      start: propType.getStart(),
                      length: propType.getWidth(),
                    })
                  }
                } else if (
                  
                  ts.isConstructorTypeNode(typeDeclarationNode) ||
                  ts.isClassDeclaration(typeDeclarationNode)
                ) {
                  diagnostics.push({
                    file: source,
                    category: ts.DiagnosticCategory.Warning,
                    code: NEXT_TS_ERRORS.INVALID_CLIENT_ENTRY_PROP,
                    messageText: `Props must be serializable for components in the "use client" entry file, "${propName}" is invalid.`,
                    start: propType.getStart(),
                    length: propType.getWidth(),
                  })
                }
              }
            }
          }
        }
      }
    }

    return diagnostics
  },
}

export default clientBoundary
