import { type IContentItem, type Elements } from "@kontent-ai/delivery-sdk";
import { type Author } from "./author";


export type Post = IContentItem<{
  
  author: Elements.LinkedItemsElement<Author>;

  
  content: Elements.RichTextElement;

  
  cover_image: Elements.AssetsElement;

  
  date: Elements.DateTimeElement;

  
  excerpt: Elements.TextElement;

  
  slug: Elements.UrlSlugElement;

  
  title: Elements.TextElement;
}>;
