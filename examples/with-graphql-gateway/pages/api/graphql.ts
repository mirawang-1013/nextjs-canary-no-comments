
import type { NextApiRequest, NextApiResponse } from "next";
import { createServer } from "@graphql-yoga/node";

import { getBuiltMesh } from "../../.mesh";

async function buildServer() {
  
  const mesh = await getBuiltMesh();
  
  const server = createServer({
    plugins: mesh.plugins,
    graphiql: {
      endpoint: "/api/graphql",
      title: "GraphQL Gateway",
    },
  });

  return server;
}

const server$ = buildServer();

export default async function apiHandler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  return (await server$).requestListener(req, res);
}
