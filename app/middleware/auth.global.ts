export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const { $supabase } = useNuxtApp()

  const {
    data: { session },
  } = await $supabase.auth.getSession()

  const isDashboard = to.path.startsWith("/dashboard")
  const isSuperAdminRoute = to.path.startsWith("/super-admin")
  const isAuthPage = to.path === "/auth"

  // 1. Belum login mencoba akses halaman privat
  if ((isDashboard || isSuperAdminRoute) && !session) {
    return navigateTo("/auth")
  }

  // 2. Jika sudah login, verifikasi role & status
  if (session) {
    const email = session.user?.email

    if (!email) {
      await $supabase.auth.signOut()
      return navigateTo("/auth")
    }

    // Gunakan useState agar data role tidak di-fetch berulang kali di setiap pindah halaman
    const userRoleCache = useState<{
      isSuperAdmin: boolean
      status: string
    } | null>("auth-role-cache", () => null)

    let roleCheck = userRoleCache.value

    // Hanya fetch ke API jika data cache belum ada
    if (!roleCheck) {
      try {
        roleCheck = await $fetch("/api/auth/role-check", {
          method: "POST",
          body: { email },
        })
        userRoleCache.value = roleCheck
      } catch (error) {
        // Jika gagal cek role (misal token invalid/expired), keluarkan user
        await $supabase.auth.signOut()
        return navigateTo("/auth")
      }
    }

    // Akun suspended
    if (roleCheck?.status === "SUSPENDED") {
      userRoleCache.value = null // Hapus cache
      await $supabase.auth.signOut()
      return navigateTo("/auth?error=suspended")
    }

    // Auth page tetapi sudah login -> lempar ke dashboard masing-masing
    if (isAuthPage) {
      const target = roleCheck?.isSuperAdmin ? "/super-admin" : "/dashboard"
      return navigateTo(target)
    }

    // Seller mencoba masuk super-admin
    if (isSuperAdminRoute && !roleCheck?.isSuperAdmin) {
      return navigateTo("/dashboard")
    }

    // Super Admin mencoba masuk dashboard seller
    if (isDashboard && roleCheck?.isSuperAdmin) {
      return navigateTo("/super-admin")
    }
  }
})
