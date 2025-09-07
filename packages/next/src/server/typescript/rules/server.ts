import {
  DISALLOWED_SERVER_REACT_APIS,
  DISALLOWED_SERVER_REACT_DOM_APIS,
  NEXT_TS_ERRORS,
} from '../constant'
import { getTs } from '../utils'
import type tsModule from 'typescript/lib/tsserverlibrary'

const serverLayer = {
  
  filterCompletionsAtPosition(entries: tsModule.CompletionEntry[]) {
    return entries.filter((e: tsModule.CompletionEntry) => {
      
      if (
        DISALLOWED_SERVER_REACT_APIS.includes(e.name) &&
        e.source === 'react'
      ) {
        return false
      }
      return true
    })
  },

  
  hasDisallowedReactAPIDefinition(
    definitions: readonly tsModule.DefinitionInfo[]
  ) {
    return definitions?.some(
      (d) =>
        DISALLOWED_SERVER_REACT_APIS.includes(d.name) &&
        d.containerName === 'React'
    )
  },

  
  getSemanticDiagnosticsForImportDeclaration(
    source: tsModule.SourceFile,
    node: tsModule.ImportDeclaration
  ) {
    const ts = getTs()

    const diagnostics: tsModule.Diagnostic[] = []

    const importPath = node.moduleSpecifier.getText(source!)
    const importClause = node.importClause
    const namedBindings = importClause?.namedBindings

    if (importClause) {
      if (/^['"]react['"]$/.test(importPath)) {
        // Check if it imports "useState"
        if (namedBindings && ts.isNamedImports(namedBindings)) {
          const elements = namedBindings.elements
          for (const element of elements) {
            const name = element.name.getText(source!)
            if (DISALLOWED_SERVER_REACT_APIS.includes(name)) {
              diagnostics.push({
                file: source,
                category: ts.DiagnosticCategory.Error,
                code: NEXT_TS_ERRORS.INVALID_SERVER_API,
                messageText: `"${name}" is not allowed in Server Components.`,
                start: element.name.getStart(),
                length: element.name.getWidth(),
              })
            }
          }
        }
      } else if (/^['"]react-dom['"]$/.test(importPath)) {
        // Check if it imports "useFormState"
        if (namedBindings && ts.isNamedImports(namedBindings)) {
          const elements = namedBindings.elements
          for (const element of elements) {
            const name = element.name.getText(source!)
            if (DISALLOWED_SERVER_REACT_DOM_APIS.includes(name)) {
              diagnostics.push({
                file: source,
                category: ts.DiagnosticCategory.Error,
                code: NEXT_TS_ERRORS.INVALID_SERVER_API,
                messageText: `"${name}" is not allowed in Server Components.`,
                start: element.name.getStart(),
                length: element.name.getWidth(),
              })
            }
          }
        }
      }
    }

    return diagnostics
  },
}

export default serverLayer
