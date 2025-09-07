import { createClient } from "edgedb";
import e from "./dbschema/edgeql-js";


export const client = createClient({
  
  tlsSecurity: "insecure",
});
export { e };
