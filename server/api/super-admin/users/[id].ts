import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id")

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "User ID is required",
    })
  }

  try {
    // UPDATE USER STATUS
    if (event.method === "PATCH") {
      const body = await readBody(event)

      if (!["ACTIVE", "SUSPENDED"].includes(body.status)) {
        throw createError({
          statusCode: 400,
          statusMessage: "Invalid user status",
        })
      }

      const user = await prisma.user.update({
        where: {
          id,
        },
        data: {
          status: body.status,
        },
      })

      return {
        success: true,
        message: "Successfully updated user status",
        data: user,
      }
    }

    // GET USER DETAIL
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        products: true,
      },
    })

    if (!user) {
      throw createError({
        statusCode: 404,
        statusMessage: "User not found",
      })
    }

    return {
      success: true,
      message: "Successfully fetched user detail",
      data: user,
    }
  } catch (error) {
    console.error(error)

    throw createError({
      statusCode: 500,
      statusMessage: "Internal server error",
    })
  }
})
