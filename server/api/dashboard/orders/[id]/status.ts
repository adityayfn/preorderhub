import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const id = getRouterParam(event, "id")

  const { status } = body

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "ID pesanan tidak ditemukan.",
    })
  }

  try {
    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        orderStatus: status,
      },
    })
    return {
      success: true,
      message: "Status pesanan berhasil diperbarui.",
      data: updatedOrder,
    }
  } catch (error: any) {
    console.error("Gagal update status order:", error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || "Terjadi kesalahan pada server.",
    })
  }
})
