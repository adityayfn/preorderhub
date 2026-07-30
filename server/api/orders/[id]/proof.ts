import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  if (getMethod(event) !== "POST") {
    throw createError({
      statusCode: 405,
      statusMessage: "Method Not Allowed",
    })
  }

  const id = getRouterParam(event, "id")
  const body = await readBody(event)

  if (!body.imageUrl) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bukti transfer belum diupload",
    })
  }

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "ID order tidak valid",
    })
  }

  try {
    const order = await prisma.order.findUnique({
      where: { id },
    })

    if (!order) {
      throw createError({
        statusCode: 404,
        statusMessage: "Order tidak ditemukan",
        message: "Order yang Anda tuju tidak tersedia.",
      })
    }

    const payment = await prisma.payment.findFirst({
      where: {
        orderId: id,
      },
      orderBy: {
        createdAt: "asc",
      },
    })

    if (!payment) {
      await prisma.payment.create({
        data: {
          orderId: order.id,
          amount: order.totalAmount,
          proofImage: body.imageUrl,
          status: "PENDING",
        },
      })

      return {
        success: true,
        message: "Bukti transfer berhasil dikirim",
      }
    }

    if (payment.status === "APPROVED") {
      throw createError({
        statusCode: 400,
        statusMessage: "Pembayaran sudah diverifikasi",
        message: "Pembayaran ini sudah disetujui dan tidak dapat diubah.",
      })
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        proofImage: body.imageUrl,
        status: "PENDING",
      },
    })

    await prisma.order.update({
      where: { id: order.id },
      data: {
        paymentStatus: "PENDING",
        orderStatus: "WAITING_PAYMENT",
      },
    })

    return {
      success: true,
      message: "Bukti transfer berhasil dikirim",
    }
  } catch (error: unknown) {
    console.error("Proof upload error:", error)

    throw createError({
      statusCode: 500,
      statusMessage: "Gagal mengupload bukti transfer",
      message: "Terjadi kesalahan saat mengunggah bukti transfer.",
    })
  }
})
