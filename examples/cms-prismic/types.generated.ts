

import type * as prismicT from "@prismicio/types";
import type * as prismic from "@prismicio/client";

type Simplify<T> = {
  [KeyType in keyof T]: T[KeyType];
};

interface AuthorDocumentData {
  
  name: prismicT.TitleField;
  
  picture: prismicT.ImageField<never>;
}

export type AuthorDocument<Lang extends string = string> =
  prismicT.PrismicDocumentWithoutUID<
    Simplify<AuthorDocumentData>,
    "author",
    Lang
  >;

interface PostDocumentData {
  
  title: prismicT.TitleField;
  
  date: prismicT.DateField;
  
  author: prismicT.RelationField<"author">;
  
  excerpt: prismicT.KeyTextField;
  
  cover_image: prismicT.ImageField<never>;
  
  slices: prismicT.SliceZone<PostDocumentDataSlicesSlice>;
}

type PostDocumentDataSlicesSlice = TextSlice | ImageSlice;

export type PostDocument<Lang extends string = string> =
  prismicT.PrismicDocumentWithUID<Simplify<PostDocumentData>, "post", Lang>;
export type AllDocumentTypes = AuthorDocument | PostDocument;

interface ImageSliceDefaultPrimary {
  
  image: prismicT.ImageField<never>;
}

export type ImageSliceDefault = prismicT.SharedSliceVariation<
  "default",
  Simplify<ImageSliceDefaultPrimary>,
  never
>;

type ImageSliceVariation = ImageSliceDefault;

export type ImageSlice = prismicT.SharedSlice<"image", ImageSliceVariation>;

interface TextSliceDefaultPrimary {
  
  text: prismicT.RichTextField;
}

export type TextSliceDefault = prismicT.SharedSliceVariation<
  "default",
  Simplify<TextSliceDefaultPrimary>,
  never
>;

type TextSliceVariation = TextSliceDefault;

export type TextSlice = prismicT.SharedSlice<"text", TextSliceVariation>;
declare module "@prismicio/client" {
  interface CreateClient {
    (
      repositoryNameOrEndpoint: string,
      options?: prismic.ClientConfig,
    ): prismic.Client<AllDocumentTypes>;
  }
}
