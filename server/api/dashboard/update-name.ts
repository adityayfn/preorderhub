import { createClient } from "@supabase/supabase-js"
import prisma from "~~/lib/prisma"

export default defineEventHandler(async (event) => {
  // 1. Ambil token dari Header
  const authHeader = getHeader(event, "Authorization")
  const token = authHeader?.replace("Bearer ", "")

  if (!token) {
    throw createError({
      statusCode: 401,
      statusMessage: "Auth session missing",
    })
  }

  // 2. Ambil nama baru dari body (bukan password)
  const { name } = await readBody(event)
  if (!name || name.trim().length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: "Nama tidak boleh kosong",
    })
  }

  const config = useRuntimeConfig()

  // 3. Buat client standar untuk memverifikasi token user yang sedang login
  const supabaseClient = createClient(
    config.public.supabaseUrl,
    config.public.supabasePublishableKey,
    {
      auth: { persistSession: false },
    },
  )

  // Verifikasi apakah token JWT milik user ini valid dan aktif
  const {
    data: { user },
    error: userError,
  } = await supabaseClient.auth.getUser(token)

  if (userError || !user || !user.email) {
    throw createError({
      statusCode: 401,
      statusMessage: "Token tidak valid atau sudah kedaluwarsa",
    })
  }

  // 4. CEK STATUS USER KE DATABASE (Pastikan tidak disuspend)
  const dbUser = await prisma.user.findUnique({
    where: { email: user.email },
    select: { id: true, status: true },
  })

  if (!dbUser || dbUser.status === "SUSPENDED") {
    throw createError({
      statusCode: 403,
      statusMessage: "Akun Anda telah disuspend oleh Administrator.",
    })
  }

  try {
    // 5. Update nama user di database Prisma Anda berdasarkan email/id
    await prisma.user.update({
      where: { email: user.email },
      data: { name: name.trim() },
    })

    return {
      success: true,
      message: "Nama berhasil diperbarui",
    }
  } catch (error: any) {
    if (error?.statusCode === 403) {
      throw error
    }

    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage:
        error.statusMessage || "Terjadi kesalahan server saat memperbarui nama",
    })
  }
})
