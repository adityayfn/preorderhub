import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  // Verifikasi Secret Key agar tidak bisa dipanggil sembarang orang
  const authHeader = getHeader(event, "Authorization")
  if (authHeader !== `Bearer ${config.CRON_SECRET}`) {
    throw createError({ statusCode: 401 })
  }

  await prisma.product.updateMany({
    where: { status: "ACTIVE", deadline: { lt: new Date() } },
    data: { status: "CLOSED" },
  })

  return { success: true }
})
