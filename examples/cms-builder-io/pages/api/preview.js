import { getDraftPost } from "@/lib/api";
import { BUILDER_CONFIG } from "@/lib/constants";
import querystring from "querystring";

export default async function preview(req, res) {
  const postId = req.query[`builder.overrides.${BUILDER_CONFIG.postsModel}`];
  if (req.query.secret !== BUILDER_CONFIG.previewSecret || !postId) {
    return res.status(401).json({ message: "Invalid request" });
  }

  
  const post = await getDraftPost(postId);

  
  if (!post) {
    return res.status(401).json({ message: "Invalid post" });
  }

  
  res.setPreviewData({
    postDraftId: postId,
  });

  
  
  res.writeHead(307, {
    Location: `/posts/${post.data.slug}?${querystring.stringify(req.query)}`,
  });
  res.end();
}
