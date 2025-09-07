import { type IContentItem, type Elements } from "@kontent-ai/delivery-sdk";

export type Author = IContentItem<{
  
  name: Elements.TextElement;

  
  picture: Elements.AssetsElement;
}>;
