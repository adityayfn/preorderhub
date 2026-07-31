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

            <!-- Bagian bawah: Angka -->
            <p class="text-2xl font-bold text-slate-900 mt-3">{{ count }}</p>
          </div>
        </div>
      </div>

      <!-- 🕒 PESANAN TERBARU (LATEST ORDERS) -->
      <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h3 class="text-base font-semibold text-slate-900">
              Pesanan Terakhir
            </h3>
            <p class="mt-1 text-sm text-slate-500">
              Daftar pesanan terakhir yang masuk ke sistem.
            </p>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm text-slate-600">
            <thead class="bg-slate-50 text-slate-700 uppercase text-xs">
              <tr>
                <th class="p-3 rounded-l-xl">Invoice</th>
                <th class="p-3">Pemesan</th>
                <th class="p-3">Produk</th>
                <th class="p-3">Total</th>
                <th class="p-3">Status</th>
                <th class="p-3 rounded-r-xl">Waktu</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr
                v-for="order in (summary.latestOrders || []).slice(0, 5)"
                :key="order.id"
                class="hover:bg-slate-50/50 transition"
              >
                <td class="p-3 font-semibold text-slate-900">
                  #{{ order.invoiceNumber }}
                </td>
                <td class="p-3 font-medium text-slate-800">
                  {{ order.customerName }}
                </td>
                <td class="p-3 text-slate-600">
                  {{ order.product?.title || "Produk" }}
                  <span class="text-xs text-slate-400"
                    >({{ order.quantity }} pcs)</span
                  >
                </td>
                <td class="p-3 font-semibold text-blue-600">
                  Rp {{ order.totalAmount.toLocaleString("id-ID") }}
                </td>
                <td class="p-3">
                  <span
                    class="inline-block px-2.5 py-1 rounded-full text-xs font-semibold uppercase"
                    :class="getOrderStatusBadgeClass(order.orderStatus)"
                  >
                    {{ order.orderStatus }}
                  </span>
                </td>
                <td class="p-3 text-xs text-slate-400">
                  {{ formatDate(order.createdAt) }}
                </td>
              </tr>

              <!-- Jika belum ada pesanan -->
              <tr v-if="!summary.latestOrders?.length">
                <td colspan="6" class="p-8 text-center text-slate-400">
                  Belum ada pesanan terbaru.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { $supabase } = useNuxtApp()

// Mengambil data dari endpoint backend
const {
  data: response,
  pending,
  refresh,
} = await useAsyncData("dashboard-summary", async () => {
  const {
    data: { session },
  } = await $supabase.auth.getSession()
  const token = session?.access_token

  return await $fetch("/api/dashboard/reports/summary", {
    method: "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })
})

const summary = computed(() => response.value?.data)

// Helper untuk format tanggal
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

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

// Helper warna badge untuk grid breakdown status atas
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

// Helper warna badge untuk tabel status order di latest orders
const getOrderStatusBadgeClass = (status: string) => {
  switch (status) {
    case "WAITING_PAYMENT":
      return "bg-amber-100 text-amber-700"
    case "PRODUCTION":
      return "bg-blue-100 text-blue-700"
    case "READY":
      return "bg-indigo-100 text-indigo-700"
    case "SHIPPING":
      return "bg-purple-100 text-purple-700"
    case "COMPLETED":
      return "bg-emerald-100 text-emerald-700"
    case "CANCELLED":
      return "bg-rose-100 text-rose-700"
    default:
      return "bg-slate-100 text-slate-700"
  }
}
</script>
