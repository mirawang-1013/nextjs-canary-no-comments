import { Tigris } from "@tigrisdata/core";
import { TodoItem } from "../db/models/todoItems";

async function main() {
  
  const tigrisClient = new Tigris();
  
  await tigrisClient.getDatabase().initializeBranch();
  
  await tigrisClient.registerSchemas([TodoItem]);
}

main();
