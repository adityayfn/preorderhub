import prisma from "~~/lib/prisma"
import type { H3Event } from "h3"

export async function validateUserActive(event: H3Event, email: string) {
  if (!email) return

  const user = await prisma.user.findUnique({
    where: { email },
    select: { status: true },
  })

  if (user && user.status === "SUSPENDED") {
    throw createError({
      statusCode: 403,
      statusMessage: "Akun Anda telah disuspend oleh Administrator.",
    })
  }
}
