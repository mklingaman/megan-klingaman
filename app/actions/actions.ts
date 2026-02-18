"use server";

import { cookies } from "next/headers";

export async function cookieAction(value: string) {
  const cookieStore = await cookies();

  // Set cookie
  cookieStore.set("color-theme", value);
}
