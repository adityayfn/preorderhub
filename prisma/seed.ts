import { UserRole } from "@prisma/client"
import prisma from "../lib/prisma"
import bcrypt from "bcrypt"

async function main() {
  const exists = await prisma.user.findUnique({
    where: {
      email: "admin@preorderhub.com",
    },
  })

  if (exists) {
    console.log("Super admin already exists")
    return
  }

  const hashedPassword = await bcrypt.hash("admin", 10)

  await prisma.user.create({
    data: {
      name: "Super Admin",
      email: "admin@preorderhub.com",
      password: hashedPassword,
      role: UserRole.SUPER_ADMIN,
    },
  })

  console.log("Super admin created")
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })
