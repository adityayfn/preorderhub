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

    // Ambil data user dari database untuk cek ID dan status suspend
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

    const query = getQuery(event)
    const productId = query.productId as string
    const status = query.status as string

    // 🛑 2. AMBIL HANYA DAFTAR PRODUK MILIK SELLER TERSEBUT (Kecuali Super Admin)
    const productWhere: any = {}
    if (dbUser.role !== "SUPER_ADMIN") {
      productWhere.userId = dbUser.id
    }

    const products = await prisma.product.findMany({
      where: productWhere,
      select: { id: true, title: true },
    })

    // Ambil kumpulan ID produk milik seller ini agar aman dari manipulasi query parameter
    const sellerProductIds = products.map((p) => p.id)

    // 🛑 3. SUSUN KONDISI WHERE UNTUK ORDER
    const whereCondition: any = {
      // Pastikan order yang diambil HANYA milik produk seller ini
      productId: { in: sellerProductIds },
    }

    if (productId && productId !== "all") {
      // Validasi apakah productId yang diminta benar-benar milik seller ini
      if (sellerProductIds.includes(productId)) {
        whereCondition.productId = productId
      } else {
        whereCondition.productId = "INVALID_ID" // Paksa kosong jika mencoba mengakses produk seller lain
      }
    }

    if (status && status !== "all") {
      whereCondition.orderStatus = status
    }

    const orders = await prisma.order.findMany({
      where: whereCondition,
      include: {
        product: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    const totalOrders = orders.length
    const totalQty = orders.reduce((acc, order) => acc + order.quantity, 0)

    const sizeBreakdown: Record<string, number> = {}
    const colorBreakdown: Record<string, number> = {}

    orders.forEach((order) => {
      // Rekap ukuran
      if (order.size) {
        const size = order.size.toUpperCase()
        sizeBreakdown[size] = (sizeBreakdown[size] || 0) + order.quantity
      }

      // Rekap warna
      if (order.color) {
        const color = order.color.toUpperCase()
        colorBreakdown[color] = (colorBreakdown[color] || 0) + order.quantity
      }
    })

    return {
      success: true,
      data: {
        orders,
        summary: {
          totalOrders,
          totalQty,
          sizeBreakdown,
          colorBreakdown,
        },
        products, // Hanya produk milik seller ini yang dikirim ke frontend untuk pilihan dropdown filter
      },
    }
  } catch (error: any) {
    console.error("Error vendor report:", error)
    if (error?.statusCode) throw error

    throw createError({
      statusCode: 500,
      statusMessage: "Gagal memuat laporan vendor",
    })
  }
})
