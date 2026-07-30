import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id")

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "ID order tidak valid",
    })
  }

  const order = await prisma.order.findFirst({
    where: {
      OR: [{ id }, { invoiceNumber: id }],
    },
    include: {
      product: {
        include: {
          user: {
            select: {
              name: true,
              whatsapp: true,
            },
          },
        },
      },

      payments: {
        orderBy: { createdAt: "desc" },
      },
    },
  })

  if (!order) {
    throw createError({
      statusCode: 404,
      statusMessage: "Order tidak ditemukan",
      message: "Nomor invoice atau ID order tidak valid.",
    })
  }

  return {
    success: true,
    data: order,
  }
})
