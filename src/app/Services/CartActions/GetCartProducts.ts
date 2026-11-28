"use server";
import { getToken } from "../GetMyToken";
import { cart } from "@/app/interface/cart";

export async function GetCartProducts(): Promise<cart> {
  const token = await getToken();

  const req = await fetch(`${process.env.Base_URL}cart`, {
    headers: {
      "content-type": "application/json",
      token: `${token ? token : ""}`,
    },
  });

  const res = await req.json();

  return res;
}
