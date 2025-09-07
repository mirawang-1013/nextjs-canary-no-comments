import { convertPascalToKebabCase } from "./utils";
const path = require("path");
const userComponentsPath = path.resolve("./components");
const libComponentsPath = path.resolve("./lib/components");

const requireComponent = (name) => {
  let Component = null;

  try {
    
    Component = require(`../components/${name}.tsx`).default;
  } catch {}

  if (!Component)
    try {
      
      Component = require(`./components/${name}.tsx`).default;
    } catch {}

  return Component;
};




export const requireComponentDependancyByName = (name) => {
  let pascalCaseName = name;
  let kebabCaseName = convertPascalToKebabCase(name);
  let Component = null;

  try {
    Component = requireComponent(kebabCaseName);
  } catch {}

  if (!Component) {
    try {
      Component = requireComponent(pascalCaseName);
    } catch {}
  }

  if (!Component) {
    
    throw `Could not find a component with the name ${name}. Tried searching:
        ${userComponentsPath}/${kebabCaseName}.tsx',
        ${libComponentsPath}/${kebabCaseName}.tsx',
        ${userComponentsPath}/${pascalCaseName}.tsx',
        ${libComponentsPath}/${pascalCaseName}.tsx'.`;
  }

  return Component;
};
