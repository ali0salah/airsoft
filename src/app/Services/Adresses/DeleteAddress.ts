"use server";
import { getToken } from "../GetMyToken";
import { Address } from "./../../interface/Address";

export async function DeleteAdress(id: string): Promise<Address> {
  const token = await getToken();

  const req = await fetch(`${process.env.Base_URL}addresses/${id}`, {
    method: "DELETE",

    headers: {
      token: `${token ? token : ""}`,
    },
  });

  const res = await req.json();

  return res;
}
