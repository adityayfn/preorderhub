<template>
  <div class="flex h-screen overflow-hidden bg-slate-50">
    <!-- ========================================== -->
    <!-- 1. DESKTOP SIDEBAR (Tersembunyi di Mobile) -->
    <!-- ========================================== -->
    <aside
      class="hidden w-64 flex-col border-r border-slate-200 bg-white p-5 lg:flex"
    >
      <div class="mb-8 px-2">
        <p class="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
          PREORDERHUB
        </p>
      </div>

      <nav class="flex flex-1 flex-col gap-2">
        <NuxtLink
          to="/dashboard"
          @click="isMobileMenuOpen = false"
          :class="navBaseClass"
          :active-class="navActiveClass"
          :exact-active-class="navActiveClass"
        >
          <Icon name="heroicons:chart-pie" class="h-5 w-5" /> Overview
        </NuxtLink>

        <NuxtLink
          to="/dashboard/products"
          :class="navBaseClass"
          :active-class="navActiveClass"
        >
          <Icon name="heroicons:shopping-bag" class="h-5 w-5" /> Produk Saya
        </NuxtLink>

        <NuxtLink
          to="/dashboard/orders"
          :class="navBaseClass"
          :active-class="navActiveClass"
        >
          <Icon name="heroicons:inbox-arrow-down" class="h-5 w-5" /> Orders
        </NuxtLink>
        <NuxtLink
          to="/dashboard/vendor"
          @click="isMobileMenuOpen = false"
          :class="navBaseClass"
          :active-class="navActiveClass"
        >
          <Icon name="heroicons:book-open" class="h-5 w-5" /> Laporan Vendor
        </NuxtLink>
        <NuxtLink
          to="/dashboard/profile"
          :class="navBaseClass"
          :active-class="navActiveClass"
        >
          <Icon name="heroicons:user-circle" class="h-5 w-5" /> Profil
        </NuxtLink>
      </nav>

      <div class="mt-auto border-t border-slate-100 pt-4">
        <button
          @click="handleLogout"
          :class="navLogoutClass"
          class="cursor-pointer"
        >
          <Icon name="heroicons:arrow-left-on-rectangle" class="h-5 w-5" />
          Keluar
        </button>
      </div>
    </aside>

    <!-- ========================================== -->
    <!-- 2. MOBILE SIDEBAR DRAWER (Overlay)         -->
    <!-- ========================================== -->
    <div v-if="isMobileMenuOpen" class="fixed inset-0 z-50 lg:hidden">
      <!-- Backdrop Gelap -->
      <div
        class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        @click="isMobileMenuOpen = false"
      ></div>

      <!-- Drawer Slide Panel -->
      <aside
        class="fixed inset-y-0 left-0 flex w-3/4 max-w-sm flex-col bg-white p-5 shadow-2xl"
      >
        <div class="mb-8 flex items-center justify-between px-2">
          <p
            class="text-sm font-bold uppercase tracking-[0.25em] text-blue-600"
          >
            PREORDERHUB
          </p>
          <button
            @click="isMobileMenuOpen = false"
            class="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"
          >
            <Icon name="heroicons:x-mark" class="h-5 w-5" />
          </button>
        </div>

        <nav class="flex flex-1 flex-col gap-2">
          <NuxtLink
            to="/dashboard"
            @click="isMobileMenuOpen = false"
            :class="navBaseClass"
            :active-class="navActiveClass"
            :exact-active-class="navActiveClass"
          >
            <Icon name="heroicons:chart-pie" class="h-5 w-5" /> Overview
          </NuxtLink>

          <NuxtLink
            to="/dashboard/products"
            @click="isMobileMenuOpen = false"
            :class="navBaseClass"
            :active-class="navActiveClass"
          >
            <Icon name="heroicons:shopping-bag" class="h-5 w-5" /> Produk Saya
          </NuxtLink>

          <NuxtLink
            to="/dashboard/orders"
            @click="isMobileMenuOpen = false"
            :class="navBaseClass"
            :active-class="navActiveClass"
          >
            <Icon name="heroicons:inbox-arrow-down" class="h-5 w-5" /> Orders
          </NuxtLink>
          <NuxtLink
            to="/dashboard/vendor"
            @click="isMobileMenuOpen = false"
            :class="navBaseClass"
            :active-class="navActiveClass"
          >
            <Icon name="heroicons:book-open" class="h-5 w-5" /> Laporan Vendor
          </NuxtLink>
          <NuxtLink
            to="/dashboard/profile"
            @click="isMobileMenuOpen = false"
            :class="navBaseClass"
            :active-class="navActiveClass"
          >
            <Icon name="heroicons:user-circle" class="h-5 w-5" /> Profil
          </NuxtLink>
        </nav>

        <div class="mt-auto border-t border-slate-100 pt-4">
          <button
            @click="handleLogout"
            :class="navLogoutClass"
            class="cursor-pointer"
          >
            <Icon name="heroicons:arrow-left-on-rectangle" class="h-5 w-5" />
            Keluar
          </button>
        </div>
      </aside>
    </div>

    <!-- ========================================== -->
    <!-- 3. MAIN CONTENT AREA                       -->
    <!-- ========================================== -->
    <div class="flex flex-1 flex-col overflow-hidden">
      <!-- Mobile Header (Hanya Muncul di HP) -->
      <header
        class="flex items-center justify-between border-b border-slate-200 bg-white p-4 lg:hidden"
      >
        <button
          @click="isMobileMenuOpen = true"
          class="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
        >
          <Icon name="heroicons:bars-3" class="h-6 w-6" />
        </button>
        <p class="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
          PREORDERHUB
        </p>
        <div class="h-10 w-10"></div>
        <!-- Spacer penyeimbang layout flex -->
      </header>

      <!-- Main Content -->
      <main class="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <Alert :alert="alert" />

        <div
          v-if="isLoading"
          class="flex h-full items-center justify-center text-slate-500"
        >
          Memuat data dashboard...
        </div>

        <div v-else class="mx-auto max-w-6xl space-y-6">
          <DashboardHeader :user="user" />

          <!-- Render Konten Halaman Disini -->
          <NuxtPage :user="user" @refresh="getProfile" />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"

// -- Tambahan State untuk Menu Mobile --
const isMobileMenuOpen = ref(false)

const { $supabase } = useNuxtApp()
const { alert, showAlert } = useAlert()
const user = ref<any>(null)
const isLoading = ref(true)

const getProfile = async () => {
  try {
    const {
      data: { session },
    } = await $supabase.auth.getSession()
    if (!session?.user?.email) throw new Error("Sesi tidak valid")

    const res = await $fetch<any>("/api/dashboard/me", {
      method: "POST",
      body: { email: session.user.email },
    })
    user.value = res.data
  } catch (err: unknown) {
    const error = err as { statusCode?: number; response?: { status?: number } }

    // 🛑 TANGKAP ERROR 403 (AKUN DISUSPEND)
    if (error?.statusCode === 403 || error?.response?.status === 403) {
      await $supabase.auth.signOut()
      navigateTo("/account-suspended")
      return // Hentikan eksekusi selanjutnya
    }

    showAlert("error", "Gagal memuat data", "Coba refresh halaman.")
  } finally {
    isLoading.value = false
  }
}

const handleLogout = async () => {
  await $supabase.auth.signOut()
  navigateTo("/auth")
}

onMounted(() => {
  getProfile()
})

const navBaseClass =
  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all text-slate-600 hover:bg-slate-50 hover:text-slate-900"
const navActiveClass =
  "bg-blue-50 font-semibold text-blue-700 hover:bg-blue-50 hover:text-blue-700"
const navLogoutClass =
  "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-rose-600 transition-all hover:bg-rose-50"
</script>
