"use server";
import { getToken } from "../GetMyToken";

export async function GetmyWishlist(): Promise<wishlist> {
  const token = await getToken();

  const req = await fetch(`${process.env.Base_URL}wishlist`, {
    headers: {
      token: `${token ? token : ""}`,
    },
  });

  const res = await req.json();

  return res;
}
