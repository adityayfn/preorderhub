import prisma from "~~/lib/prisma"

const createInvoiceNumber = () => {
  const now = new Date()
  const yyyy = now.getFullYear()
  const mm = String(now.getMonth() + 1).padStart(2, "0")
  const dd = String(now.getDate()).padStart(2, "0")
  const random = Math.floor(1000 + Math.random() * 9000)

  return `PO-${yyyy}${mm}${dd}-${random}`
}

export default defineEventHandler(async (event) => {
  if (getMethod(event) !== "POST") {
    throw createError({
      statusCode: 405,
      statusMessage: "Method Not Allowed",
    })
  }

  const body = await readBody(event)

  const {
    productId,
    customerName,
    customerPhone,
    customerAddress,
    size,
    color,
    quantity,
    paymentType,
  } = body

  if (
    !productId ||
    !customerName ||
    !customerPhone ||
    !customerAddress ||
    !size ||
    !quantity ||
    !paymentType
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Field pesanan tidak lengkap",
      message: "Mohon lengkapi semua data yang wajib diisi.",
    })
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
  })

  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: "Produk tidak ditemukan",
      message: "Produk yang Anda pilih tidak tersedia.",
    })
  }

  if (product.paymentMode === "FULL_PAYMENT" && paymentType !== "FULL") {
    throw createError({
      statusCode: 400,
      statusMessage: "Metode pembayaran tidak valid",
      message: "Produk ini hanya menerima pembayaran full.",
    })
  }

  if (
    product.paymentMode === "DOWN_PAYMENT" &&
    !["FULL", "DP"].includes(paymentType)
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Metode pembayaran tidak valid",
      message: "Pilih pembayaran full atau DP.",
    })
  }

  const qty = Number(quantity)
  const subtotal = Number(product.price) * qty
  const totalAmount = subtotal
  const dpPercent = Number(product.dpPercent ?? 50)
  const dpAmount = Math.round((totalAmount * dpPercent) / 100)
  const initialPaymentAmount = paymentType === "DP" ? dpAmount : totalAmount
  const remainingAmount = totalAmount - initialPaymentAmount

  const invoiceNumber = createInvoiceNumber()

  try {
    const order = await prisma.order.create({
      data: {
        invoiceNumber,
        productId: product.id,
        productTitle: product.title,
        productPrice: product.price,
        bankAccount: product.bankAccount,
        bankName: product.bankName,
        bankOwner: product.bankOwner,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerAddress: customerAddress.trim(),
        size: size.toUpperCase().trim(),
        color: color?.trim() || null,
        quantity: qty,
        subtotal,
        totalAmount,
        paidAmount: 0,
        remainingAmount,
        paymentType,
        paymentMode: product.paymentMode,
        paymentStatus: "PENDING",
        orderStatus: "WAITING_PAYMENT",
      },
    })

    await prisma.payment.create({
      data: {
        orderId: order.id,
        amount: initialPaymentAmount,
        proofImage: null,
        status: "PENDING",
      },
    })

    return {
      success: true,
      message: "Pesanan berhasil dibuat",
      data: {
        id: order.id,
        invoiceNumber: order.invoiceNumber,
      },
    }
  } catch (error: unknown) {
    console.error("Create order error:", error)

    throw createError({
      statusCode: 500,
      statusMessage: "Gagal membuat pesanan",
      message: "Terjadi kesalahan saat menyimpan pesanan.",
    })
  }
})
