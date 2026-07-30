import { PrismaClient } from "@prisma/client"

export default defineEventHandler(async (event) => {
  try {
    // Ambil email atau userId dari query atau body
    const query = getQuery(event)
    const body = await readBody(event)

    const email = (query.email as string) || body.email
    const userId = (query.userId as string) || body.userId

    // Validasi input
    if (!email && !userId) {
      throw createError({
        statusCode: 400,
        statusMessage: "Email atau userId harus disediakan",
      })
    }

    const prisma = new PrismaClient()

    // Cari user berdasarkan email atau ID
    const user = await prisma.user.findUnique({
      where: email ? { email } : { id: userId },
    })

    if (!user) {
      throw createError({
        statusCode: 404,
        statusMessage: "User tidak ditemukan",
      })
    }
    const isActive = user.status === "ACTIVE"
    const isSuspended = user.status === "SUSPENDED"

    // Cek role dan return hasilnya
    const isSuperAdmin = user.role === "SUPER_ADMIN"
    const isAdmin = user.role === "ADMIN"

    return {
      success: true,
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      isSuperAdmin,
      isAdmin,
      hasAdminAccess: isSuperAdmin || isAdmin, // true jika super admin atau admin
      isActive,
      isSuspended,
    }
  } catch (error) {
    console.error("Role check error:", error)
    throw error
  }
})
