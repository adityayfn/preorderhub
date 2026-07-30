import prisma from "~~/lib/prisma"

const createSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 200)

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const {
    userId,
    title,
    slug,
    description,
    price,
    image,
    paymentMode,
    dpPercent,
    deadline,
    bankName,
    bankAccount,
    bankOwner,
    status,
    colors,
  } = body

  if (
    !userId ||
    !title ||
    !price ||
    !paymentMode ||
    !deadline ||
    !bankName ||
    !bankAccount ||
    !bankOwner
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Field produk tidak lengkap",
    })
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { status: true },
  })

  if (!user || user.status === "SUSPENDED") {
    throw createError({
      statusCode: 403,
      statusMessage: "Akun Anda telah disuspend oleh Administrator.",
    })
  }

  const productSlug =
    slug || `${createSlug(title)}-${Date.now().toString().slice(-4)}`

  try {
    const product = await prisma.product.create({
      data: {
        userId,
        title,
        slug: productSlug,
        description: description || null,
        price: Number(price),
        image: image || null,
        colors,
        paymentMode,
        dpPercent: dpPercent ? Number(dpPercent) : null,
        deadline: new Date(deadline),
        bankName,
        bankAccount,
        bankOwner,
        status: status || "ACTIVE",
      },
    })

    return {
      success: true,
      data: product,
    }
  } catch (error: unknown) {
    console.error("Create product error:", error)
    throw createError({
      statusCode: 500,
      statusMessage: "Gagal membuat produk",
    })
  }
})
