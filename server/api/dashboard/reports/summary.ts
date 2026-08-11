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

    // Ambil data user & ID produknya secara bersamaan (Paralel) untuk efisiensi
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

    // 🛑 2. TENTUKAN FILTER PRODUK (Kecuali Super Admin)
    const productWhere =
      dbUser.role === "SUPER_ADMIN" ? {} : { userId: dbUser.id }

    // Ambil ID produk milik seller dalam bentuk array of strings langsung
    const sellerProducts = await prisma.product.findMany({
      where: productWhere,
      select: { id: true },
    })
    const sellerProductIds = sellerProducts.map((p) => p.id)

    // Jika seller belum punya produk sama sekali, langsung return 0 agar tidak error query kosong
    if (sellerProductIds.length === 0) {
      return {
        success: true,
        data: {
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
        },
      }
    }

    const orderFilter = { productId: { in: sellerProductIds } }

    // 🛑 3. JALANKAN QUERY DATABASE SECARA PARALEL (Agregasi & Ambil 5 Data Terbaru)
    // Ini membuat database menghitung langsung secara native, jauh lebih cepat!
    const [aggregations, statusGroups, latestOrders, totalOrdersCount] =
      await Promise.all([
        // A. Hitung total quantity terjual dan total revenue via database aggregate
        prisma.order.aggregate({
          where: orderFilter,
          _sum: {
            quantity: true,
            totalAmount: true,
            remainingAmount: true,
          },
        }),

        // B. Hitung breakdown status langsung dikelompokkan oleh database
        prisma.order.groupBy({
          by: ["orderStatus"],
          where: orderFilter,
          _count: {
            orderStatus: true,
          },
        }),

        // C. Ambil tepat 5 order terbaru saja (Batasi data sejak awal query)
        prisma.order.findMany({
          where: orderFilter,
          include: { product: true },
          orderBy: { createdAt: "desc" },
          take: 5,
        }),

        // D. Hitung total keseluruhan order
        prisma.order.count({
          where: orderFilter,
        }),
      ])

    // E. Hitung total sisa tagihan (belum lunas) untuk order yang paymentStatus !== 'PAID'
    const unpaidAggregation = await prisma.order.aggregate({
      where: {
        ...orderFilter,
        paymentStatus: { not: "PAID" },
      },
      _sum: {
        remainingAmount: true,
      },
    })

    // Mapping hasil breakdown status dari database ke format object UI Anda
    const statusMap: Record<string, number> = {}
    statusGroups.forEach((group) => {
      statusMap[group.orderStatus] = group._count.orderStatus
    })

    const statusBreakdown = {
      pending: statusMap["WAITING_PAYMENT"] || 0,
      production: statusMap["PRODUCTION"] || 0,
      ready: statusMap["READY"] || 0,
      shipping: statusMap["SHIPPING"] || 0,
      completed: statusMap["COMPLETED"] || 0,
      cancelled: statusMap["CANCELLED"] || 0,
    }

    return {
      success: true,
      data: {
        totalOrders: totalOrdersCount,
        totalQuantity: aggregations._sum.quantity || 0,
        totalRevenue: aggregations._sum.totalAmount || 0,
        totalUnpaid: unpaidAggregation._sum.remainingAmount || 0,
        statusBreakdown,
        latestOrders,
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
