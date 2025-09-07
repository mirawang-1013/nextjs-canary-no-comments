import type { NextApiRequest, NextApiResponse } from "next";
import { validatePreview } from "../../lib/api";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  
  

  
  const validationResp = await validatePreview({
    agilityPreviewKey: req.query.agilitypreviewkey,
    slug: req.query.slug,
    contentID: req.query.contentid,
  });

  if (validationResp.error) {
    return res.status(401).end(`${validationResp.message}`);
  }

  
  res.setDraftMode({ enable: true });

  
  if (!("slug" in validationResp)) {
    throw new Error("invariant missing slug in validation response");
  }
  res.writeHead(307, { Location: validationResp.slug });
  res.end();
}
