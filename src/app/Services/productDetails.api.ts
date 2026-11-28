"use server";
import { ProductDetails } from "../interface/ProductDetails";

export async function GetProductDetails(
  id: string,
): Promise<ProductDetails | null> {
  const req = await fetch(`${process.env.Base_URL}products/${id}`);
  if (!req.ok) {
    return null;
  }
  const res = await req.json();
  return res.data ?? null;
}
