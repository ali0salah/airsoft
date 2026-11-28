"use server";

import { Product } from "../interface/Products";

export async function GetAllProducts(): Promise<Product[]> {
  const req = await fetch(`${process.env.Base_URL}products`);
  const res = await req.json();
  return res.data;
}
