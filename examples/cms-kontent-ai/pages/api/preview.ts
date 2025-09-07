import { NextApiRequest, NextApiResponse } from "next";
import { getPostBySlug } from "../../lib/api";

export default async function preview(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  
  
  if (
    req.query.secret !== process.env.KONTENT_PREVIEW_SECRET ||
    !req.query.slug
  ) {
    return res
      .status(401)
      .json({ message: "Invalid token or slug not specified" });
  }

  
  const post = await getPostBySlug(req.query.slug as string, true);

  
  if (!post) {
    return res.status(401).json({ message: "Invalid slug" });
  }

  
  res.setDraftMode({ enable: true });

  
  
  res.writeHead(307, { Location: `/posts/${post.slug}` });
  res.end();
}
