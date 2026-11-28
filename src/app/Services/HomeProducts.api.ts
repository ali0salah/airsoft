"use server";
import { Product } from "../interface/Products";

export async function GetHomeProducts(): Promise<Product[]> {
  const req = await fetch(`${process.env.Base_URL}products?limit=12`);
  const res = await req.json();
  return res.data;
}
