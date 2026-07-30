import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  try {
    const res = await prisma.product.findMany({
      orderBy: {
        createdAt: "asc",
      },
    })

    if (res.length === 0) {
      throw createError({
        statusCode: 404,
        statusMessage: "No products found",
      })
    }
    return {
      statusCode: 200,
      statusMessage: "Success",
      data: res,
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
    })
  }
})
