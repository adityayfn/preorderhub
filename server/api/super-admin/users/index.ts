import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  try {
    const users = await prisma.user.findMany({
      where: { role: "ADMIN" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    })

    return {
      success: true,
      data: users,
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
    })
  }
})
