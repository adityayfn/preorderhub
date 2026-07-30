import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  if (getMethod(event) !== "POST") {
    throw createError({
      statusCode: 405,
      statusMessage: "Method Not Allowed",
    })
  }

  const orderId = getRouterParam(event, "id")
  const body = await readBody(event)

  if (!orderId) {
    throw createError({
      statusCode: 400,
      statusMessage: "Order ID tidak valid",
    })
  }

  const paymentId = body?.paymentId
  const status = body?.status

  if (!paymentId || !status) {
    throw createError({
      statusCode: 400,
      statusMessage: "Data verifikasi tidak lengkap",
    })
  }

  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
  })

  if (!payment) {
    throw createError({
      statusCode: 404,
      statusMessage: "Payment tidak ditemukan",
    })
  }

  // cegah approve/reject dua kali
  if (payment.status !== "PENDING") {
    throw createError({
      statusCode: 400,
      statusMessage: "Payment sudah diverifikasi",
    })
  }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
  })

  if (!order) {
    throw createError({
      statusCode: 404,
      statusMessage: "Order tidak ditemukan",
    })
  }

  const result = await prisma.$transaction(async (tx) => {
    // update payment
    const updatedPayment = await tx.payment.update({
      where: { id: paymentId },
      data: {
        status,
      },
    })

    // APPROVE
    if (status === "APPROVED") {
      const nextPaidAmount = (order.paidAmount ?? 0) + updatedPayment.amount

      const nextRemainingAmount = Math.max(
        0,
        order.totalAmount - nextPaidAmount,
      )

      await tx.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: nextRemainingAmount > 0 ? "PARTIAL" : "PAID",

          // DP langsung masuk produksi
          orderStatus:
            order.orderStatus === "WAITING_PAYMENT"
              ? "PRODUCTION"
              : order.orderStatus,

          paidAmount: nextPaidAmount,
          remainingAmount: nextRemainingAmount,
        },
      })
    }

    // REJECT
    if (status === "REJECTED") {
      await tx.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: "REJECTED",
        },
      })
    }

    return updatedPayment
  })

  return {
    success: true,
    data: result,
  }
})
