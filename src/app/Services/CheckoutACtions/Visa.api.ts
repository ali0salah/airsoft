"use server";
import { getToken } from "../GetMyToken";

export async function VisaPayment(data: { details: string; phone: string; city: string }, cartid: string) {
  const token = await getToken();
  const req = await fetch(
    `${process.env.Base_URL}orders/checkout-session/${cartid}?url=${process.env.Domain}`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        token: `${token ? token : ""}`,
      },
      body: JSON.stringify({
        shippingAddress: {
          ...data,
        },
      }),
    },
  );

  const res = await req.json();

  return res;
}

