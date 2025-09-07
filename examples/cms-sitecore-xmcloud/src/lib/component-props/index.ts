import {
  ComponentParams,
  ComponentRendering,
  SitecoreContextValue,
} from "@sitecore-jss/sitecore-jss-nextjs";


export type ComponentProps = {
  rendering: ComponentRendering;
  params: ComponentParams;
};


export type ComponentWithContextProps = ComponentProps & {
  sitecoreContext: SitecoreContextValue;
};
