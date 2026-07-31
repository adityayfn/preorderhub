import prisma from "~~/lib/prisma"
import { useServerSupabase } from "#server/utils/supabaseServer"

export default defineEventHandler(async (event) => {
  try {
    // 🛑 1. VERIFIKASI SELLER YANG SEDANG LOGIN
    const authHeader = getHeader(event, "Authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      throw createError({ statusCode: 401, statusMessage: "Unauthorized" })
    }

    const supabase = useServerSupabase()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token)

    if (authError || !user || !user.email) {
      throw createError({ statusCode: 401, statusMessage: "Sesi tidak valid" })
    }

    const dbUser = await prisma.user.findUnique({
      where: { email: user.email },
      select: { id: true, status: true, role: true },
    })

    if (!dbUser || dbUser.status === "SUSPENDED") {
      throw createError({
        statusCode: 403,
        statusMessage: "Akun Anda telah disuspend oleh Administrator.",
      })
    }

    // 🛑 2. AMBIL ID PRODUK MILIK SELLER INI (Kecuali Super Admin)
    const productWhere: any = {}
    if (dbUser.role !== "SUPER_ADMIN") {
      productWhere.userId = dbUser.id
    }

    const sellerProducts = await prisma.product.findMany({
      where: productWhere,
      select: { id: true },
    })

    const sellerProductIds = sellerProducts.map((p) => p.id)

    // 🛑 3. AMBIL HANYA ORDER DARI PRODUK MILIK SELLER TERSEBUT + TAMBAHKAN LATEST ORDERS
    const orders = await prisma.order.findMany({
      where: {
        productId: { in: sellerProductIds },
      },
      include: {
        product: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    const totalOrders = orders.length

    // Hitung Total Produk Terjual (akumulasi dari field quantity)
    const totalQuantity = orders.reduce((acc, order) => acc + order.quantity, 0)

    // Hitung Total Nilai Order (akumulasi dari totalAmount)
    const totalRevenue = orders.reduce(
      (acc, order) => acc + order.totalAmount,
      0,
    )

    // Hitung Belum Lunas
    const totalUnpaid = orders
      .filter((order) => order.paymentStatus !== "PAID")
      .reduce((acc, order) => acc + order.remainingAmount, 0)

    // Breakdown Status Order
    const statusBreakdown = {
      pending: orders.filter((o) => o.orderStatus === "WAITING_PAYMENT").length,
      production: orders.filter((o) => o.orderStatus === "PRODUCTION").length,
      ready: orders.filter((o) => o.orderStatus === "READY").length,
      shipping: orders.filter((o) => o.orderStatus === "SHIPPING").length,
      completed: orders.filter((o) => o.orderStatus === "COMPLETED").length,
      cancelled: orders.filter((o) => o.orderStatus === "CANCELLED").length,
    }

    // 🛑 4. AMBIL 5 ORDER TERBARU UNTUK FITUR LATEST ORDER DI DASHBOARD
    const latestOrders = orders.slice(0, 5)

    return {
      success: true,
      data: {
        totalOrders,
        totalQuantity,
        totalRevenue,
        totalUnpaid,
        statusBreakdown,
        latestOrders, // Dikirim agar bisa langsung dipakai di halaman overview
      },
    }
  } catch (error: any) {
    console.error("Error fetching order summary:", error)
    if (error?.statusCode) throw error

    throw createError({
      statusCode: 500,
      statusMessage: "Gagal mengambil ringkasan laporan order",
    })
  }
})
