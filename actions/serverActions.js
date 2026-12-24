"use server";

import prisma from "../prisma/client";
import { generateRandomString } from "../lib/helpers";
import { redirect } from "next/navigation";

export async function createUrl(formData) {
  const longurl = formData.get("longUrl");
  let newId = generateRandomString(5);
  let created = false;
  try {
    const url = new URL(longurl);
    let found = true;
    while (found) {
      const oldUrl = await prisma.uRL.findFirst({ where: { urlId: newId } });
      if (!oldUrl) {
        found = false;
        break;
      }
      newId = generateRandomString(5);
    }

    await prisma.uRL.create({
      data: {
        longUrl: url.href,
        urlId: newId,
      },
    });
    created = true;
  } catch (err) {
    console.error(err);
  }
  // Only show the "done" page when the short link was really saved.
  redirect(created ? `/done?id=${newId}` : "/");
}
