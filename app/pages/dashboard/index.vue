<template>
  <div class="space-y-6 p-6">
    <div>
      <h2 class="text-xl font-bold text-slate-900">
        Laporan & Ringkasan Order
      </h2>
      <p class="text-sm text-slate-500">
        Statistik dan rekapitulasi data pesanan.
      </p>
    </div>

    <!-- Tampilkan loading jika data belum siap -->
    <div v-if="pending" class="text-sm text-slate-400">
      Memuat data laporan...
    </div>

    <!-- Tampilkan konten jika data sudah ada -->
    <div v-else-if="summary" class="space-y-6">
      <!-- 📊 KARTU RINGKASAN UTAMA -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <!-- Total Order -->
        <div class="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p
            class="text-xs font-medium uppercase tracking-wider text-slate-400"
          >
            Total Order
          </p>
          <p class="mt-2 text-2xl font-bold text-slate-900">
            {{ summary.totalOrders }}
          </p>
        </div>

        <!-- Total Produk Terjual -->
        <div class="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p
            class="text-xs font-medium uppercase tracking-wider text-slate-400"
          >
            Total Produk Terjual
          </p>
          <p class="mt-2 text-2xl font-bold text-slate-900">
            {{ summary.totalQuantity }}
            <span class="text-sm font-normal text-slate-500">pcs</span>
          </p>
        </div>

        <!-- Total Nilai Order -->
        <div class="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p
            class="text-xs font-medium uppercase tracking-wider text-slate-400"
          >
            Total Nilai Pesanan
          </p>
          <p class="mt-2 text-2xl font-bold text-emerald-600">
            Rp {{ summary.totalRevenue.toLocaleString("id-ID") }}
          </p>
        </div>

        <!-- Belum Lunas -->
        <div class="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p
            class="text-xs font-medium uppercase tracking-wider text-slate-400"
          >
            Belum Lunas
          </p>
          <p class="mt-2 text-2xl font-bold text-amber-600">
            Rp {{ summary.totalUnpaid.toLocaleString("id-ID") }}
          </p>
        </div>
      </div>

      <!-- 📌 BREAKDOWN STATUS ORDER -->
      <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h3 class="text-base font-semibold text-slate-900 mb-4">
          Breakdown Status Order
        </h3>

        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <div
            v-for="(count, status) in summary.statusBreakdown"
            :key="status"
            class="flex flex-col justify-between rounded-xl border border-slate-100 bg-slate-50/50 p-4 text-center transition hover:bg-slate-50"
          >
            <!-- Bagian atas: Badge Status -->
            <div>
              <span
                class="inline-block px-2.5 py-1 rounded-full text-xs font-semibold uppercase leading-tight"
                :class="getStatusBadgeClass(status)"
              >
                {{ formatStatusName(status) }}
              </span>
            </div>

            <!-- Bagian bawah: Angka (Otomatis sejajar rata bawah) -->
            <p class="text-2xl font-bold text-slate-900 mt-3">{{ count }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { $supabase } = useNuxtApp()

// Mengambil data dari endpoint backend yang baru dibuat
// Gunakan useAsyncData + $fetch untuk menyertakan token otorisasi
const {
  data: response,
  pending,
  refresh,
} = await useAsyncData("dashboard-summary", async () => {
  // 1. Ambil token session Supabase yang sedang login
  const {
    data: { session },
  } = await $supabase.auth.getSession()
  const token = session?.access_token

  // 2. Panggil API summary dengan header Authorization
  return await $fetch("/api/dashboard/reports/summary", {
    method: "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })
})

// Ambil bagian data object-nya
const summary = computed(() => response.value?.data)

// Helper untuk mempercantik nama label status di UI
const formatStatusName = (status: string) => {
  const mapping: Record<string, string> = {
    pending: "Menunggu Pembayaran",
    production: "Production",
    ready: "Ready",
    shipping: "Shipping",
    completed: "Completed",
    cancelled: "Cancelled",
  }
  return mapping[status] || status
}

// Helper warna badge untuk tiap status
const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-amber-100 text-amber-700"
    case "production":
      return "bg-blue-100 text-blue-700"
    case "ready":
      return "bg-indigo-100 text-indigo-700"
    case "shipping":
      return "bg-purple-100 text-purple-700"
    case "completed":
      return "bg-emerald-100 text-emerald-700"
    case "cancelled":
      return "bg-rose-100 text-rose-700"
    default:
      return "bg-slate-100 text-slate-700"
  }
}
</script>
