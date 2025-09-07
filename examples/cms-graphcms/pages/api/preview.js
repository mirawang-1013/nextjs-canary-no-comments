import { getPreviewPostBySlug } from "../../lib/graphcms";

export default async function handler(req, res) {
  
  
  if (
    req.query.secret !== process.env.GRAPHCMS_PREVIEW_SECRET ||
    !req.query.slug
  ) {
    return res.status(401).json({ message: "Invalid token" });
  }

  
  const post = await getPreviewPostBySlug(req.query.slug);

  
  if (!post) {
    return res.status(401).json({ message: "Invalid slug" });
  }

  
  res.setDraftMode({ enable: true });

  
  
  res.writeHead(307, { Location: `/posts/${post.slug}` });
  res.end();
}
