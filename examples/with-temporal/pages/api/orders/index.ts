import { NextApiRequest, NextApiResponse } from "next";
import { WorkflowClient } from "@temporalio/client";
import { order } from "../../../temporal/src/workflows";

export type Data = {
  result: string;
};

function getUserId(token?: string): string {
  
  
  return "user-id-123";
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>,
) {
  if (req.method !== "POST") {
    res.send({ result: "Error code 405: use POST" });
    return;
  }

  const userId: string = getUserId(req.headers.authorization);
  const { itemId, quantity } = JSON.parse(req.body);

  
  const client = new WorkflowClient();

  
  const result = await client.execute(order, {
    taskQueue: "my-nextjs-project",
    workflowId: "my-business-id",
    args: [userId, itemId, quantity],
  });

  return res.status(200).json({ result });
}
