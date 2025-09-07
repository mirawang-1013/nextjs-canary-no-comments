import { ConfigPlugin, JssConfig } from "..";


class FallbackPlugin implements ConfigPlugin {
  
  order = 100;

  async exec(config: JssConfig) {
    return Object.assign({}, config, {
      defaultLanguage: config.defaultLanguage || "en",
      sitecoreApiKey: config.sitecoreApiKey || "no-api-key-set",
    });
  }
}

export const fallbackPlugin = new FallbackPlugin();
