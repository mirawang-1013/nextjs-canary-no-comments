import type { NextApiRequest, NextApiResponse } from "next";
import { client, e } from "../../../client";



export default async function handle(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const { title, content, authorName } = req.body;

  const result = await e
    .insert(e.Post, {
      title,
      content,
      authorName,
    })
    .run(client);
  res.json(result);
}
