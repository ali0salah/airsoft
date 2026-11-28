"use server";
export async function SendCODE(data: { email: string }) {
  const req = await fetch(`${process.env.Base_URL}auth/forgotPasswords`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const res = await req.json();

  return res;
}
