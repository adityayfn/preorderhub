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

  // 1. Validasi status aktif user
  await validateUserActive(event, email)

  // Ambil query parameter untuk pagination opsional (default: ambil semua atau batasi jika perlu)
  const query = getQuery(event)
  const page = Number(query.page) || 1
  const limit = Number(query.limit) || 50
  const skip = (page - 1) * limit

  // 2. Query efisien: Ambil order berdasarkan produk milik user langsung via relasi email tanpa findUnique terpisah
  // Sekaligus gunakan select field secukupnya untuk mengurangi ukuran payload data
  const [orders, totalOrders] = await Promise.all([
    prisma.order.findMany({
      where: {
        product: {
          user: {
            email: email,
          },
        },
      },
      select: {
        id: true,
        invoiceNumber: true,
        customerName: true,
        customerPhone: true,
        customerAddress: true,
        size: true,
        color: true,
        quantity: true,
        subtotal: true,
        totalAmount: true,
        paidAmount: true,
        remainingAmount: true,
        paymentType: true,
        paymentMode: true,
        paymentStatus: true,
        orderStatus: true,
        createdAt: true,
        product: {
          select: {
            id: true,
            title: true,
            slug: true,
            price: true,
          },
        },
        payments: {
          select: {
            id: true,
            amount: true,
            status: true,
            proofImage: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: limit,
      skip: skip,
    }),

    // Hitung total data untuk keperluan info pagination di frontend
    prisma.order.count({
      where: {
        product: {
          user: {
            email: email,
          },
        },
      },
    }),
  ])

  // Jika user tidak ditemukan sama sekali produknya / datanya kosong
  if (!orders && totalOrders === 0) {
    // Opsional: Cek apakah usernya memang ada
    const userExist = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    })
    if (!userExist) {
      throw createError({
        statusCode: 404,
        statusMessage: "User tidak ditemukan",
      })
    }
  }

  return {
    success: true,
    meta: {
      total: totalOrders,
      page,
      limit,
      totalPages: Math.ceil(totalOrders / limit),
    },
    data: orders,
  }
})
