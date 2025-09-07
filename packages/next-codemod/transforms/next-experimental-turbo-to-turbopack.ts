

import type {
  API as JSCodeShiftAPI,
  Options as JSCodeShiftOptions,
  FileInfo,
  ObjectExpression,
  Property,
  ObjectProperty,
  SpreadElement,
  SpreadProperty,
  ObjectMethod,
} from 'jscodeshift'
import { createParserFromPath } from '../lib/parser'
import { isNextConfigFile } from './lib/utils'


const RENAMED_EXPERIMENTAL_PROPERTIES = {
  memoryLimit: 'turbopackMemoryLimit',
  minify: 'turbopackMinify',
  treeShaking: 'turbopackTreeShaking',
  sourceMaps: 'turbopackSourceMaps',
}

export default function transformer(
  file: FileInfo,
  _api: JSCodeShiftAPI,
  options: JSCodeShiftOptions
): string {
  const j = createParserFromPath(file.path)
  const root = j(file.source)
  let hasChanges = false

  if (
    !isNextConfigFile(file) &&
    process.env.NODE_ENV !== 'test' 
  ) {
    return file.source
  }

  
  function processConfigObject(configObj: ObjectExpression): boolean {
    
    const experimentalProp = configObj.properties.find(
      (prop) =>
        isStaticProperty(prop) &&
        prop.key &&
        prop.key.type === 'Identifier' &&
        prop.key.name === 'experimental'
    )

    if (!experimentalProp || !isStaticProperty(experimentalProp)) {
      return false
    }

    const experimentalObj = experimentalProp.value
    if (experimentalObj.type !== 'ObjectExpression') {
      return false
    }

    
    const turboProp = experimentalObj.properties.find(
      (prop) =>
        isStaticProperty(prop) &&
        prop.key &&
        prop.key.type === 'Identifier' &&
        prop.key.name === 'turbo'
    )

    if (!turboProp || !isStaticProperty(turboProp)) {
      return false
    }

    const turboObj = turboProp.value
    if (turboObj.type !== 'ObjectExpression') {
      return false
    }

    const regularProps = []
    const specialProps = []

    turboObj.properties.forEach((prop) => {
      if (
        isStaticProperty(prop) &&
        prop.key &&
        prop.key.type === 'Identifier' &&
        RENAMED_EXPERIMENTAL_PROPERTIES[prop.key.name]
      ) {
        
        specialProps.push(
          j.objectProperty(
            j.identifier(RENAMED_EXPERIMENTAL_PROPERTIES[prop.key.name]),
            prop.value
          )
        )
      } else {
        
        regularProps.push(prop)
      }
    })

    const existingProps = experimentalObj.properties.filter(
      (prop) =>
        !(
          isStaticProperty(prop) &&
          prop.key &&
          prop.key.type === 'Identifier' &&
          prop.key.name === 'turbo'
        )
    )

    experimentalObj.properties = [...existingProps, ...specialProps]

    
    if (experimentalObj.properties.length === 0) {
      configObj.properties = configObj.properties.filter(
        (prop) =>
          !(
            isStaticProperty(prop) &&
            prop.key &&
            prop.key.type === 'Identifier' &&
            prop.key.name === 'experimental'
          )
      )
    }

    
    if (regularProps.length > 0) {
      
      const turbopackProp = j.objectProperty(
        j.identifier('turbopack'),
        j.objectExpression(regularProps)
      )

      configObj.properties.push(turbopackProp)
    }

    return true
  }

  root.find(j.ObjectExpression).forEach((path) => {
    if (processConfigObject(path.value)) {
      hasChanges = true
    }
  })

  
  
  root
    .find(j.AssignmentExpression, {
      left: {
        type: 'MemberExpression',
        object: {
          type: 'MemberExpression',
          object: {
            type: 'MemberExpression',
            property: { type: 'Identifier', name: 'experimental' },
          },
          property: { type: 'Identifier', name: 'turbo' },
        },
      },
    })
    .forEach((path) => {
      if (path.node.left.type !== 'MemberExpression') return

      
      let varName = null
      let currentPath = path.node.left.object
      while (currentPath?.type === 'MemberExpression') {
        currentPath = currentPath.object
      }
      if (currentPath?.type === 'Identifier') {
        varName = currentPath.name
      }

      if (!varName) return

      
      let propName: string | undefined = undefined
      if (
        path.node.left.property &&
        path.node.left.property.type === 'Identifier'
      ) {
        propName = path.node.left.property.name
      } else {
        return
      }

      
      if (propName && RENAMED_EXPERIMENTAL_PROPERTIES[propName]) {
        const newAssignment = j.assignmentExpression(
          '=',
          j.memberExpression(
            j.memberExpression(
              j.identifier(varName),
              j.identifier('experimental')
            ),
            j.identifier(RENAMED_EXPERIMENTAL_PROPERTIES[propName])
          ),
          path.node.right
        )

        j(path).replaceWith(newAssignment)
        hasChanges = true
      } else if (propName) {
        
        const newAssignment = j.assignmentExpression(
          '=',
          j.memberExpression(
            j.memberExpression(
              j.identifier(varName),
              j.identifier('turbopack')
            ),
            j.identifier(propName)
          ),
          path.node.right
        )

        j(path).replaceWith(newAssignment)
        hasChanges = true
      }
    })

  
  root.find(j.AssignmentExpression).forEach((path) => {
    if (path.node.left.type !== 'MemberExpression') return

    
    let obj = path.node.left.object
    let props = []

    
    while (obj && obj.type === 'MemberExpression') {
      if (obj.property && obj.property.type === 'Identifier') {
        props.unshift(obj.property.name)
      }
      obj = obj.object
    }

    
    let varName = null
    if (obj && obj.type === 'Identifier') {
      varName = obj.name
    }

    if (!varName) return

    
    if (
      props.length >= 3 &&
      props[0] === 'experimental' &&
      props[1] === 'turbo'
    ) {
      
      let finalProp: string | undefined = undefined
      if (
        path.node.left.property &&
        path.node.left.property.type === 'Identifier'
      ) {
        finalProp = path.node.left.property.name
      } else {
        
        return
      }

      
      const middleProps = props.slice(2) 

      
      let newLeft = j.memberExpression(
        j.identifier(varName),
        j.identifier('turbopack')
      )

      
      for (const prop of middleProps) {
        newLeft = j.memberExpression(newLeft, j.identifier(prop))
      }

      
      newLeft = j.memberExpression(newLeft, j.identifier(finalProp))

      const newAssignment = j.assignmentExpression(
        '=',
        newLeft,
        path.node.right
      )

      j(path).replaceWith(newAssignment)
      hasChanges = true
    }
  })

  
  return hasChanges ? root.toSource(options) : file.source
}

function isStaticProperty(
  prop:
    | Property
    | ObjectProperty
    | SpreadElement
    | SpreadProperty
    | ObjectMethod
): prop is Property | ObjectProperty {
  return prop.type === 'Property' || prop.type === 'ObjectProperty'
}
