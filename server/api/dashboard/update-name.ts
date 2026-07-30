import { createClient } from "@supabase/supabase-js"
import prisma from "~~/lib/prisma" // 👈 1. Import Prisma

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

  // 2. Ambil password baru dari body
  const { password } = await readBody(event)
  if (!password || password.length < 6) {
    throw createError({
      statusCode: 400,
      statusMessage: "Password minimal 6 karakter",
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

  // 🛑 4. CEK STATUS USER KE DATABASE (Pastikan tidak disuspend)
  const dbUser = await prisma.user.findUnique({
    where: { email: user.email },
    select: { status: true },
  })

  if (!dbUser || dbUser.status === "SUSPENDED") {
    throw createError({
      statusCode: 403,
      statusMessage: "Akun Anda telah disuspend oleh Administrator.",
    })
  }

  // 5. Buat client menggunakan SERVICE ROLE KEY (Admin) khusus untuk mengeksekusi update password
  const supabaseAdmin = createClient(
    config.public.supabaseUrl,
    config.supabaseServiceKey,
    {
      auth: { persistSession: false },
    },
  )

  try {
    // 6. Update password user secara langsung menggunakan ID-nya
    const { error: updateError } =
      await supabaseAdmin.auth.admin.updateUserById(user.id, {
        password: password,
      })

    if (updateError) {
      throw createError({ statusCode: 400, statusMessage: updateError.message })
    }

    return {
      success: true,
      message: "Password berhasil diperbarui",
    }
  } catch (error: any) {
    // Pastikan error 403 diteruskan dengan benar ke client
    if (error?.statusCode === 403) {
      throw error
    }

    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || "Terjadi kesalahan server",
    })
  }
})
