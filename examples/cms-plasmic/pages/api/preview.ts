import { PREVIEW_PLASMIC } from "../../plasmic-init";

export default async function preview(req, res) {
  
  
  if (
    req.query.secret !== process.env.PLASMIC_PREVIEW_SECRET ||
    !req.query.slug
  ) {
    return res.status(401).json({ message: "Invalid token" });
  }

  
  const pages = await PREVIEW_PLASMIC.fetchPages();
  const pageMeta = pages.find((p) => p.path === req.query.slug);

  
  if (!pageMeta) {
    return res.status(401).json({ message: "Invalid slug" });
  }

  
  res.setDraftMode({ enable: true });

  
  
  res.redirect(pageMeta.path);
}
