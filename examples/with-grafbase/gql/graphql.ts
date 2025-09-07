
import { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};

export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  
  DateTime: any;
};

export type Comment = {
  __typename?: "Comment";
  
  createdAt: Scalars["DateTime"];
  id: Scalars["ID"];
  message: Scalars["String"];
  post?: Maybe<Post>;
  
  updatedAt: Scalars["DateTime"];
};

export type CommentByInput = {
  id?: InputMaybe<Scalars["ID"]>;
};


export type CommentCommentRelatePostPostCreateInput = {
  slug: Scalars["String"];
  title: Scalars["String"];
};


export type CommentCommentRelatePostPostCreateRelationInput = {
  create?: InputMaybe<CommentCommentRelatePostPostCreateInput>;
  link?: InputMaybe<Scalars["ID"]>;
};


export type CommentCommentRelatePostPostUpdateRelationInput = {
  create?: InputMaybe<CommentCommentRelatePostPostCreateInput>;
  link?: InputMaybe<Scalars["ID"]>;
  unlink?: InputMaybe<Scalars["ID"]>;
};

export type CommentConnection = {
  __typename?: "CommentConnection";
  edges?: Maybe<Array<Maybe<CommentEdge>>>;
  
  pageInfo: PageInfo;
};


export type CommentCreateInput = {
  message: Scalars["String"];
  post?: InputMaybe<CommentCommentRelatePostPostCreateRelationInput>;
};

export type CommentCreatePayload = {
  __typename?: "CommentCreatePayload";
  comment?: Maybe<Comment>;
};

export type CommentDeletePayload = {
  __typename?: "CommentDeletePayload";
  deletedId: Scalars["ID"];
};

export type CommentEdge = {
  __typename?: "CommentEdge";
  cursor: Scalars["String"];
  node: Comment;
};


export type CommentUpdateInput = {
  message?: InputMaybe<Scalars["String"]>;
  post?: InputMaybe<CommentCommentRelatePostPostUpdateRelationInput>;
};

export type CommentUpdatePayload = {
  __typename?: "CommentUpdatePayload";
  comment?: Maybe<Comment>;
};

export type Mutation = {
  __typename?: "Mutation";
  
  commentCreate?: Maybe<CommentCreatePayload>;
  
  commentDelete?: Maybe<CommentDeletePayload>;
  
  commentUpdate?: Maybe<CommentUpdatePayload>;
  
  postCreate?: Maybe<PostCreatePayload>;
  
  postDelete?: Maybe<PostDeletePayload>;
  
  postUpdate?: Maybe<PostUpdatePayload>;
};

export type MutationCommentCreateArgs = {
  input: CommentCreateInput;
};

export type MutationCommentDeleteArgs = {
  by: CommentByInput;
};

export type MutationCommentUpdateArgs = {
  by: CommentByInput;
  input: CommentUpdateInput;
};

export type MutationPostCreateArgs = {
  input: PostCreateInput;
};

export type MutationPostDeleteArgs = {
  by: PostByInput;
};

export type MutationPostUpdateArgs = {
  by: PostByInput;
  input: PostUpdateInput;
};

export type PageInfo = {
  __typename?: "PageInfo";
  endCursor?: Maybe<Scalars["String"]>;
  hasNextPage: Scalars["Boolean"];
  hasPreviousPage: Scalars["Boolean"];
  startCursor?: Maybe<Scalars["String"]>;
};

export type Post = {
  __typename?: "Post";
  comments?: Maybe<CommentConnection>;
  
  createdAt: Scalars["DateTime"];
  id: Scalars["ID"];
  slug: Scalars["String"];
  title: Scalars["String"];
  
  updatedAt: Scalars["DateTime"];
};

export type PostCommentsArgs = {
  after?: InputMaybe<Scalars["String"]>;
  before?: InputMaybe<Scalars["String"]>;
  first?: InputMaybe<Scalars["Int"]>;
  last?: InputMaybe<Scalars["Int"]>;
};

export type PostByInput = {
  id?: InputMaybe<Scalars["ID"]>;
  slug?: InputMaybe<Scalars["String"]>;
};


export type PostCommentRelatePostCommentCreateInput = {
  message: Scalars["String"];
};


export type PostCommentRelatePostCommentCreateRelationInput = {
  create?: InputMaybe<PostCommentRelatePostCommentCreateInput>;
  link?: InputMaybe<Scalars["ID"]>;
};


export type PostCommentRelatePostCommentUpdateRelationInput = {
  create?: InputMaybe<PostCommentRelatePostCommentCreateInput>;
  link?: InputMaybe<Scalars["ID"]>;
  unlink?: InputMaybe<Scalars["ID"]>;
};

export type PostConnection = {
  __typename?: "PostConnection";
  edges?: Maybe<Array<Maybe<PostEdge>>>;
  
  pageInfo: PageInfo;
};


export type PostCreateInput = {
  comments?: InputMaybe<
    Array<InputMaybe<PostCommentRelatePostCommentCreateRelationInput>>
  >;
  slug: Scalars["String"];
  title: Scalars["String"];
};

export type PostCreatePayload = {
  __typename?: "PostCreatePayload";
  post?: Maybe<Post>;
};

export type PostDeletePayload = {
  __typename?: "PostDeletePayload";
  deletedId: Scalars["ID"];
};

export type PostEdge = {
  __typename?: "PostEdge";
  cursor: Scalars["String"];
  node: Post;
};


export type PostUpdateInput = {
  comments?: InputMaybe<
    Array<InputMaybe<PostCommentRelatePostCommentUpdateRelationInput>>
  >;
  slug?: InputMaybe<Scalars["String"]>;
  title?: InputMaybe<Scalars["String"]>;
};

export type PostUpdatePayload = {
  __typename?: "PostUpdatePayload";
  post?: Maybe<Post>;
};

export type Query = {
  __typename?: "Query";
  
  comment?: Maybe<Comment>;
  
  commentCollection?: Maybe<CommentConnection>;
  
  post?: Maybe<Post>;
  
  postCollection?: Maybe<PostConnection>;
};

export type QueryCommentArgs = {
  by: CommentByInput;
};

export type QueryCommentCollectionArgs = {
  after?: InputMaybe<Scalars["String"]>;
  before?: InputMaybe<Scalars["String"]>;
  first?: InputMaybe<Scalars["Int"]>;
  last?: InputMaybe<Scalars["Int"]>;
};

export type QueryPostArgs = {
  by: PostByInput;
};

export type QueryPostCollectionArgs = {
  after?: InputMaybe<Scalars["String"]>;
  before?: InputMaybe<Scalars["String"]>;
  first?: InputMaybe<Scalars["Int"]>;
  last?: InputMaybe<Scalars["Int"]>;
};

export type GetAllPostsQueryVariables = Exact<{
  first: Scalars["Int"];
}>;

export type GetAllPostsQuery = {
  __typename?: "Query";
  postCollection?: {
    __typename?: "PostConnection";
    edges?: Array<{
      __typename?: "PostEdge";
      node: { __typename?: "Post"; id: string; title: string; slug: string };
    } | null> | null;
  } | null;
};

export type GetPostBySlugQueryVariables = Exact<{
  slug: Scalars["String"];
}>;

export type GetPostBySlugQuery = {
  __typename?: "Query";
  post?: {
    __typename?: "Post";
    id: string;
    title: string;
    slug: string;
  } | null;
};

export const GetAllPostsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAllPosts" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "first" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "postCollection" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "first" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "first" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "edges" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "node" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "title" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "slug" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetAllPostsQuery, GetAllPostsQueryVariables>;
export const GetPostBySlugDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetPostBySlug" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "slug" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "post" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "by" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "slug" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "slug" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetPostBySlugQuery, GetPostBySlugQueryVariables>;
