import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const existingUser = await prisma.user.findUnique({
    where: { email: body.email },
  })

  if (existingUser) {
    throw createError({
      statusCode: 409,
      statusMessage: "Conflict",
      message: "Email is already registered.",
    })
  }

  try {
    const result = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        whatsapp: body.whatsapp,

        role: "ADMIN",
      },
    })

    return {
      success: true,
      message: "Admin created successfully",
      data: result,
    }
  } catch (error) {
    console.error("Error creating admin:", error)

    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
      message: "An error occurred while creating the admin.",
    })
  }
})
