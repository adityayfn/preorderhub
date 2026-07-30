import prisma from "~~/lib/prisma"
import { validateUserActive } from "#server/utils/authGuard"

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const body = await readBody(event)

  const email = (query.email as string) || body.email

  if (!email) {
    throw createError({
      statusCode: 400,
      statusMessage: "Email user wajib disediakan",
    })
  }

  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      products: true,
    },
  })

  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: "User tidak ditemukan",
    })
  }

  // 🛑 SISIPKAN PENGECEKAN STATUS SUSPEND DI SINI
  await validateUserActive(event, email)

  return {
    success: true,
    data: user,
  }
})
