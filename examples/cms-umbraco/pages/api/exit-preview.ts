import { NextApiResponse } from "next";

export default async function exit(_, res: NextApiResponse) {
  
  res.setDraftMode({ enable: false });

  
  res.writeHead(307, { Location: "/" });
  res.end();
}
