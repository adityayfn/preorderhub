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

    // 🛑 2. AMBIL DAFTAR PRODUK & TERAPKAN FILTER PRODUCT ID DARI QUERY
    const query = getQuery(event)
    const requestedProductId =
      typeof query.productId === "string" && query.productId.trim() !== ""
        ? query.productId.trim()
        : "all"

    const productWhere =
      dbUser.role === "SUPER_ADMIN" ? {} : { userId: dbUser.id }

    const sellerProducts = await prisma.product.findMany({
      where: productWhere,
      select: { id: true, title: true },
      orderBy: { createdAt: "desc" },
    })

    const sellerProductIds = sellerProducts.map((p) => p.id)

    const emptySummary = {
      totalOrders: 0,
      totalQuantity: 0,
      totalRevenue: 0,
      totalUnpaid: 0,
      statusBreakdown: {
        pending: 0,
        production: 0,
        ready: 0,
        shipping: 0,
        completed: 0,
        cancelled: 0,
      },
      latestOrders: [],
      productSummaries: [],
      products: sellerProducts,
    }

    if (sellerProductIds.length === 0) {
      return { success: true, data: emptySummary }
    }

    let targetProductIds = sellerProductIds

    if (requestedProductId !== "all") {
      if (!sellerProductIds.includes(requestedProductId)) {
        return { success: true, data: emptySummary }
      }
      targetProductIds = [requestedProductId]
    }

    // Ambil seluruh order milik seller agar ringkasan per produk dapat dihitung
    // sekaligus memastikan history terbaru tidak berubah oleh filter produk.
    const allOrders = await prisma.order.findMany({
      where: { productId: { in: sellerProductIds } },
      include: { product: true },
      orderBy: { createdAt: "desc" },
    })

    const targetOrders = allOrders.filter((order) =>
      targetProductIds.includes(order.productId),
    )

    const createStatusBreakdown = (orders: typeof allOrders) => ({
      pending: orders.filter(
        (order) =>
          order.orderStatus === "WAITING_PAYMENT" ||
          order.orderStatus === "WAITING_SETTLEMENT",
      ).length,
      production: orders.filter((order) => order.orderStatus === "PRODUCTION")
        .length,
      ready: orders.filter((order) => order.orderStatus === "READY").length,
      shipping: orders.filter((order) => order.orderStatus === "SHIPPING")
        .length,
      completed: orders.filter((order) => order.orderStatus === "COMPLETED")
        .length,
      cancelled: orders.filter((order) => order.orderStatus === "CANCELLED")
        .length,
    })

    const createSummary = (orders: typeof allOrders) => {
      const activeOrders = orders.filter(
        (order) => order.orderStatus !== "CANCELLED",
      )

      return {
        totalOrders: orders.length,
        totalQuantity: activeOrders.reduce(
          (sum, order) => sum + Number(order.quantity || 0),
          0,
        ),
        totalRevenue: activeOrders.reduce(
          (sum, order) => sum + Number(order.totalAmount || 0),
          0,
        ),
        totalUnpaid: orders
          .filter((order) => order.paymentStatus !== "PAID")
          .reduce((sum, order) => sum + Number(order.remainingAmount || 0), 0),
        statusBreakdown: createStatusBreakdown(orders),
      }
    }

    const targetSummary = createSummary(targetOrders)

    const productSummaries = sellerProducts.map((product) => {
      const productOrders = allOrders.filter(
        (order) => order.productId === product.id,
      )

      return {
        product,
        ...createSummary(productOrders),
      }
    })

    return {
      success: true,
      data: {
        ...targetSummary,
        latestOrders: allOrders.slice(0, 5),
        orders: targetOrders,
        products: sellerProducts,
        productSummaries,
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
