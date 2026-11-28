"use server";
export async function Reset(data: { email: string; newPassword: string }) {
  const req = await fetch(`${process.env.Base_URL}auth/resetPassword`, {
    method: "PUT",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const res = await req.json();

  return res;
}
