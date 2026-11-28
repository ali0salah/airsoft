"use server";

import { SignUpINterface } from "../interface/Auth";

export async function signup(data: SignUpINterface) {
  const req = await fetch(`${process.env.Base_URL}auth/signup`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "content-type": "application/json",
    },
  });

  const res = await req.json();
  const results = {
    req: req.ok,
    respond: res,
  };
  return results;
}
