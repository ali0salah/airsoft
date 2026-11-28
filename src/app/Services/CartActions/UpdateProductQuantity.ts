"use server";
import { getToken } from "../GetMyToken";

export async function UpdateProductQuantity(count: number, id: string) {
  const token = await getToken();

  const req = await fetch(`${process.env.Base_URL}cart/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      count: count,
    }),
    headers: {
      "content-type": "application/json",
      token: `${token ? token : ""}`,
    },
  });

  const res = await req.json();

  return res;
}
