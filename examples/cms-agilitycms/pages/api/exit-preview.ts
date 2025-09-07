import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse,
) {
  
  res.setDraftMode({ enable: false });

  
  res.writeHead(307, { Location: "/" });
  res.end();
}
