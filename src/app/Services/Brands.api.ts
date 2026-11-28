"use server";
import { Category } from "../interface/Products";

export async function GetBrands(): Promise<Category[]> {
  const req = await fetch(`${process.env.Base_URL}brands`);
  const res = await req.json();
  return res.data;
}
