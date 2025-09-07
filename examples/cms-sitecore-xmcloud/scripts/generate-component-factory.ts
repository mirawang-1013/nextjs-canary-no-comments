import fs from "fs";
import path from "path";
import generateComponentFactory, {
  ComponentFile,
  PackageDefinition,
} from "./templates/component-factory";
import { getItems, watchItems } from "./utils";



const componentFactoryPath = path.resolve("src/temp/componentFactory.ts");
const componentRootPath = "src/components";

const isWatch = process.argv.some((arg) => arg === "--watch");

function getComponentList(path: string): (PackageDefinition | ComponentFile)[] {
  const components = getItems<PackageDefinition | ComponentFile>({
    path,
    resolveItem: (path, name) => ({
      path: `${path}/${name}`,
      componentName: name,
      moduleName: name.replace(/[^\w]+/g, ""),
    }),
    cb: (name) => console.debug(`Registering JSS component ${name}`),
  });

  return components;
}


function writeComponentFactory() {
  
  const packages: PackageDefinition[] = [];
  const components = getComponentList(componentRootPath);

  components.unshift(...packages);

  const fileContent = generateComponentFactory(components);
  console.log(`Writing component factory to ${componentFactoryPath}`);
  fs.writeFileSync(componentFactoryPath, fileContent, {
    encoding: "utf8",
  });
}


function watchComponentFactory() {
  console.log(
    `Watching for changes to component factory sources in ${componentRootPath}...`,
  );

  watchItems(componentRootPath, writeComponentFactory);
}

(isWatch ? watchComponentFactory : writeComponentFactory)();
