"use server";
export async function Verify(data: { resetCode: string }) {
  const req = await fetch(`${process.env.Base_URL}auth/verifyResetCode`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const res = await req.json();

  return res;
}
