import prisma from "~~/lib/prisma"
import { validateUserActive } from "#server/utils/authGuard"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = body?.email

  if (!email) {
    throw createError({
      statusCode: 400,
      statusMessage: "Email tidak ditemukan",
    })
  }

  await validateUserActive(event, email)

  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  })

  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: "User tidak ditemukan",
    })
  }

  const orders = await prisma.order.findMany({
    where: {
      product: {
        userId: user.id,
      },
    },
    include: {
      product: {
        select: {
          id: true,
          title: true,
          slug: true,
          price: true,
        },
      },
      payments: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return {
    success: true,
    data: orders,
  }
})
