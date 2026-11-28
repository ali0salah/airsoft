"use server";
import { Order } from "../interface/Orders";
import { getToken } from "./GetMyToken";

interface OrdersResponse {
  status: string;
  count: number;
  data: Order[];
}

export async function GetOrders(id: string): Promise<Order[]> {
  const token = await getToken();

  const req = await fetch(`${process.env.Base_URL}orders/user/${id}`, {
    headers: {
      "content-type": "application/json",
      token: token ?? "",
    },
    cache: "no-store",
  });

  if (!req.ok) {
    return [];
  }

  const res: OrdersResponse = await req.json();
  return res.data ?? [];
}
