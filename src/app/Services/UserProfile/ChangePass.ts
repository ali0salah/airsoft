"use server";
import { getToken } from "../GetMyToken";
type data = {
  currentPassword: string;
  password: string;
  rePassword: string;
};
export async function ChangePassword(data: data) {
  const token = await getToken();
  const req = await fetch(`${process.env.Base_URL}users/changeMyPassword`, {
    method: "PUT",
    body: JSON.stringify(data),
    headers: {
      token: `${token ? token : ""}`,
      "content-type": "application/json",
    },
  });

  const res = await req.json();
  return res;
}
