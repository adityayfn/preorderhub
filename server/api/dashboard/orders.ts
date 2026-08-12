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

  // 1. Validasi status aktif user (sekaligus memastikan user eksis karena ditangani oleh guard)
  await validateUserActive(event, email)

  // Ambil query parameter untuk pagination (default: halaman 1, limit 50)
  const query = getQuery(event)
  const page = Math.max(1, Number(query.page) || 1)
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 50)) // Batasi max limit misal 100 agar server aman
  const skip = (page - 1) * limit

  // Definisikan kondisi where agar tidak ditulis ulang berkali-kali
  const orderWhereInput = {
    product: {
      user: {
        email: email,
      },
    },
  }

  // 2. Jalankan kueri data dan hitung total secara paralel dengan kondisi where yang bersih
  const [orders, totalOrders] = await Promise.all([
    prisma.order.findMany({
      where: orderWhereInput,
      select: {
        id: true,
        invoiceNumber: true,
        customerName: true,
        customerPhone: true,
        customerAddress: true,
        bankAccount: true,
        bankName: true,
        bankOwner: true,
        productTitle: true,
        productPrice: true,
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

    prisma.order.count({
      where: orderWhereInput,
    }),
  ])

  return {
    success: true,
    meta: {
      total: totalOrders,
      page,
      limit,
      totalPages: Math.ceil(totalOrders / limit) || 1,
    },
    data: orders,
  }
})
