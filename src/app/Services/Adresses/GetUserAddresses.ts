"use server";
import { Address } from "@/app/interface/Address";
import { getToken } from "../GetMyToken";

export async function GetAddresses(): Promise<Address> {
  const token = await getToken();
  const req = await fetch(`${process.env.Base_URL}addresses`, {
    headers: {
      token: `${token ? token : ""}`,
    },
  });

  const res = await req.json();

  return res;
}
