import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  try {
    // 1. Ambil semua data order
    const orders = await prisma.order.findMany()

    const totalOrders = orders.length

    // 2. Hitung Total Produk Terjual (akumulasi dari field quantity)
    const totalQuantity = orders.reduce((acc, order) => acc + order.quantity, 0)

    // 3. Hitung Total Nilai Order (akumulasi dari totalAmount)
    const totalRevenue = orders.reduce(
      (acc, order) => acc + order.totalAmount,
      0,
    )

    // 4. Hitung Belum Lunas (akumulasi dari remainingAmount di mana paymentStatus belum PAID)
    const totalUnpaid = orders
      .filter((order) => order.paymentStatus !== "PAID")
      .reduce((acc, order) => acc + order.remainingAmount, 0)

    // 5. Hitung Breakdown Status Order (berdasarkan field orderStatus Anda)
    const statusBreakdown = {
      pending:
        orders.filter((o) => o.orderStatus === "WAITING_PAYMENT").length ||
        orders.filter((o) => o.orderStatus === "WAITING_PAYMENT").length, // disesuaikan dengan enum OrderStatus Anda
      production: orders.filter((o) => o.orderStatus === "PRODUCTION").length,
      ready: orders.filter((o) => o.orderStatus === "READY").length,
      shipping: orders.filter((o) => o.orderStatus === "SHIPPING").length,
      completed: orders.filter((o) => o.orderStatus === "COMPLETED").length,
      cancelled: orders.filter((o) => o.orderStatus === "CANCELLED").length,
    }

    return {
      success: true,
      data: {
        totalOrders,
        totalQuantity,
        totalRevenue,
        totalUnpaid,
        statusBreakdown,
      },
    }
  } catch (error) {
    console.error("Error fetching order summary:", error)
    throw createError({
      statusCode: 500,
      statusMessage: "Gagal mengambil ringkasan laporan order",
    })
  }
})
