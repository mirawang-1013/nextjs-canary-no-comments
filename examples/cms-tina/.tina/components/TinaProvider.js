import TinaCMS from "tinacms";
import { tinaConfig } from "../schema.ts";




const TinaProvider = ({ children }) => {
  return <TinaCMS {...tinaConfig}>{children}</TinaCMS>;
};

export default TinaProvider;
