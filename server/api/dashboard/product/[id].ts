import { getRouterParams } from "h3"
import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  const method = event.node.req.method
  const params = getRouterParams(event)
  const { id } = params

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Product id wajib disediakan",
    })
  }

  if (method !== "PUT" && method !== "PATCH") {
    throw createError({
      statusCode: 405,
      statusMessage: "Method tidak diperbolehkan",
    })
  }

  const body = await readBody(event)
  const {
    title,
    description,
    price,
    image,
    paymentMode,
    dpPercent,
    deadline,
    bankName,
    bankAccount,
    bankOwner,
    status, // Status yang dikirim dari form (misal: 'ACTIVE' atau 'CLOSED')
    colors,
  } = body

  if (
    !title ||
    !price ||
    !paymentMode ||
    !deadline ||
    !bankName ||
    !bankAccount ||
    !bankOwner ||
    !status
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Field produk tidak lengkap",
    })
  }

  const parsedDeadline = new Date(deadline)
  const now = new Date()

  // 🛑 LOGIKA SINKRONISASI DEADLINE & STATUS
  let finalStatus = status

  // Jika seller memilih status 'ACTIVE', tetapi deadline yang dimasukkan sudah lewat (di masa lalu),
  // paksa ubah status menjadi 'CLOSED' agar tidak kontradiktif.
  if (status === "ACTIVE" && parsedDeadline < now) {
    finalStatus = "CLOSED"
  }

  try {
    const product = await prisma.product.update({
      where: { id },
      data: {
        title,
        description: description || null,
        price: Number(price),
        image: image || null,
        colors,
        paymentMode,
        dpPercent: dpPercent ? Number(dpPercent) : null,
        deadline: parsedDeadline,
        bankName,
        bankAccount,
        bankOwner,
        status: finalStatus, // 👈 Gunakan status yang sudah disinkronkan
      },
    })

    return {
      success: true,
      data: product,
    }
  } catch (error: unknown) {
    console.error("Update product error:", error)
    throw createError({
      statusCode: 500,
      statusMessage: "Gagal memperbarui produk",
    })
  }
})
