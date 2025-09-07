import { getPostBySlug } from "../../lib/api";

export default async function preview(req, res) {
  
  
  if (req.query.secret !== process.env.PREVIEW_API_SECRET || !req.query.slug) {
    return res.status(401).json({ message: "Invalid token" });
  }

  
  const { post } = await getPostBySlug(req.query.slug, true);

  
  if (!post) {
    return res.status(401).json({ message: "Invalid slug" });
  }

  
  res.setDraftMode({ enable: true });

  
  
  res.writeHead(307, { Location: `/posts/${post.data.slug}` });
  res.end();
}
