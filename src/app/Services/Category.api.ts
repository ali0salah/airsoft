"use server";

import { Category } from "../interface/Products";

export async function Getcategories(): Promise<Category[]> {
  const req = await fetch(`${process.env.Base_URL}categories`);
  const res = await req.json();
  return res.data;
}
