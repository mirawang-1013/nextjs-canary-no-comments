import fetch from "node-fetch";

export type ChargeResult = {
  status: string;
  errorMessage?: string;
};

export async function chargeUser(
  userId: string,
  itemId: string,
  quantity: number,
): Promise<ChargeResult> {
  
  
  
  console.log(`Charging user ${userId} for ${quantity} of item ${itemId}`);
  try {
    const response = await fetch("http://httpbin.org/get?status=success");
    const body: any = await response.json();
    return { status: body.args.status };
  } catch (e: any) {
    return { status: "failure", errorMessage: e.message };
  }
}

export async function checkAndDecrementInventory(
  itemId: string,
  quantity: number,
): Promise<boolean> {
  
  
  
  
  
  
  
  
  console.log(`Reserving ${quantity} of item ${itemId}`);
  return true;
}

export async function incrementInventory(
  itemId: string,
  quantity: number,
): Promise<boolean> {
  
  
  
  
  
  
  console.log(`Incrementing ${itemId} inventory by ${quantity}`);
  return true;
}
