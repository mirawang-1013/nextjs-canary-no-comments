import { createSchema, createYoga } from "graphql-yoga";
import gql from "graphql-tag";

import resolvers from "lib/resolvers";
import typeDefs from "lib/schema";
import { NextApiRequest, NextApiResponse } from "next";

const schema = createSchema({
  typeDefs: gql(typeDefs),
  resolvers,
});

export default createYoga<{
  req: NextApiRequest;
  res: NextApiResponse;
}>({
  schema,
  
  graphqlEndpoint: "/api/graphql",
});
