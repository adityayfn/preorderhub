export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return

  const { $supabase } = useNuxtApp()

  const {
    data: { session },
  } = await $supabase.auth.getSession()

  const isDashboard = to.path.startsWith("/dashboard")
  const isSuperAdminRoute = to.path.startsWith("/super-admin")
  const isAuthPage = to.path === "/auth"

  // Belum login
  if ((isDashboard || isSuperAdminRoute) && !session) {
    return navigateTo("/auth")
  }

  // Sudah login
  if (session) {
    const email = session.user?.email

    if (!email) {
      await $supabase.auth.signOut()
      return navigateTo("/auth")
    }

    const roleCheck = await $fetch<{
      isSuperAdmin: boolean
      status: "ACTIVE" | "SUSPENDED"
    }>("/api/auth/role-check", {
      method: "POST",
      body: {
        email,
      },
    })

    // Akun suspended
    if (roleCheck.status === "SUSPENDED") {
      await $supabase.auth.signOut()

      return navigateTo("/auth?error=suspended")
    }

    // Auth page tetapi sudah login
    if (isAuthPage) {
      const target = roleCheck.isSuperAdmin ? "/super-admin" : "/dashboard"

      return navigateTo(target)
    }

    // Seller mencoba masuk super-admin
    if (isSuperAdminRoute && !roleCheck.isSuperAdmin) {
      return navigateTo("/dashboard")
    }

    // Super Admin mencoba masuk dashboard seller
    if (isDashboard && roleCheck.isSuperAdmin) {
      return navigateTo("/super-admin")
    }
  }
})
