import type { NextApiRequest, NextApiResponse } from "next";
import { setCookie } from "../../utils/cookies";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  
  setCookie(res, "Next.js", "api-middleware!");
  
  res.end(JSON.stringify(res.getHeader("Set-Cookie")));
}
