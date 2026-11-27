<template>
  <div class="space-y-6">
    <!-- 📌 HEADER & FILTER SECTION -->
    <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <div
        class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 class="text-lg font-semibold text-slate-900">Laporan Vendor</h2>
          <p class="mt-1 text-sm text-slate-500">
            Siapkan data pesanan untuk kebutuhan produksi.
          </p>
        </div>

        <button
          @click="handleExportPDF"
          class="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 cursor-pointer"
        >
          <svg
            class="mr-2 h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
            />
          </svg>
          Export PDF
        </button>
      </div>

      <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:w-2/3">
        <div class="space-y-1">
          <label
            class="block text-xs font-medium uppercase tracking-wider text-slate-500"
            >Produk</label
          >
          <select
            v-model="selectedProduct"
            class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">Semua Produk</option>
            <option
              v-for="prod in productsList"
              :key="prod.id"
              :value="prod.id"
            >
              {{ prod.title }}
            </option>
          </select>
        </div>

        <div class="space-y-1">
          <label
            class="block text-xs font-medium uppercase tracking-wider text-slate-500"
            >Status</label
          >
          <select
            v-model="selectedStatus"
            class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">Semua Status</option>
            <option value="WAITING_PAYMENT">Waiting Payment</option>
            <option value="PRODUCTION">Production</option>
            <option value="READY">Ready</option>
            <option value="SHIPPING">Shipping</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>
      </div>
    </div>

    <!-- 📊 REKAP PRODUKSI, CARD UKURAN & CARD WARNA TERPISAH -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <!-- 1. Ringkasan Angka Utama -->
      <div
        class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 space-y-4"
      >
        <h3 class="text-base font-semibold text-slate-900">Rekap Produksi</h3>

        <div
          class="flex items-center justify-between border-b border-slate-100 pb-3"
        >
          <span class="text-sm text-slate-500">Total Order</span>
          <span class="text-base font-bold text-slate-900">{{
            reportData?.summary.totalOrders || 0
          }}</span>
        </div>

        <div class="flex items-center justify-between pb-1">
          <span class="text-sm text-slate-500">Total Qty</span>
          <span class="text-base font-bold text-blue-600"
            >{{ reportData?.summary.totalQty || 0 }} pcs</span
          >
        </div>
      </div>

      <!-- 2. Card Terpisah: Rincian Ukuran (Size) -->
      <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h3 class="text-base font-semibold text-slate-900 mb-4">
          Rincian Ukuran (Size)
        </h3>
        <div
          v-if="Object.keys(computedSizeBreakdown).length > 0"
          class="grid grid-cols-2 gap-3"
        >
          <div
            v-for="(qty, size) in computedSizeBreakdown"
            :key="size"
            class="rounded-xl border border-slate-100 bg-slate-50 p-3 text-center"
          >
            <span
              class="block text-xs font-semibold uppercase tracking-wider text-slate-400"
              >Size {{ size }}</span
            >
            <span class="mt-1 block text-xl font-bold text-slate-900">{{
              qty
            }}</span>
          </div>
        </div>
        <p v-else class="text-xs text-slate-400 text-center py-4">
          Tidak ada data ukuran.
        </p>
      </div>

      <!-- 3. Card Terpisah: Rincian Warna (Color) -->
      <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h3 class="text-base font-semibold text-slate-900 mb-4">
          Rincian Warna
        </h3>
        <div
          v-if="
            reportData?.summary.colorBreakdown &&
            Object.keys(reportData.summary.colorBreakdown).length > 0
          "
          class="grid grid-cols-2 gap-3"
        >
          <div
            v-for="(qty, color) in reportData.summary.colorBreakdown"
            :key="color"
            class="rounded-xl border border-slate-100 bg-slate-50 p-3 text-center"
          >
            <span
              class="block text-xs font-semibold uppercase tracking-wider text-slate-400"
              >{{ color }}</span
            >
            <span class="mt-1 block text-xl font-bold text-slate-900">{{
              qty
            }}</span>
          </div>
        </div>
        <p v-else class="text-xs text-slate-400 text-center py-4">
          Tidak ada data warna.
        </p>
      </div>
    </div>

    <!-- 📋 TABEL DETAIL PESANAN UNTUK VENDOR -->
    <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h3 class="text-base font-semibold text-slate-900 mb-4">
        Daftar Item Produksi
      </h3>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm text-slate-600">
          <thead class="bg-slate-50 text-slate-700 uppercase text-xs">
            <tr>
              <th class="p-3">Invoice</th>
              <th class="p-3">Produk</th>
              <th class="p-3">Ukuran & Warna</th>
              <th class="p-3">Qty</th>
              <th class="p-3">Pemesan</th>
              <th class="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="order in reportData?.orders"
              :key="order.id"
              class="border-b border-slate-100"
            >
              <td class="p-3 font-medium text-slate-900">
                #{{ order.invoiceNumber }}
              </td>
              <td class="p-3">{{ order.product.title }}</td>
              <td class="p-3">
                <span class="font-semibold text-slate-900"
                  >Size {{ order.size }}</span
                >
                <span v-if="order.color" class="text-slate-500">
                  / {{ order.color }}</span
                >
              </td>
              <td class="p-3 font-bold text-blue-600">
                {{ order.quantity }} pcs
              </td>
              <td class="p-3">{{ order.customerName }}</td>
              <td class="p-3">
                <span
                  class="inline-block px-2.5 py-1 rounded-full text-xs font-semibold uppercase"
                  :class="getStatusBadge(order.orderStatus)"
                >
                  {{ order.orderStatus }}
                </span>
              </td>
            </tr>
            <tr v-if="!reportData?.orders.length">
              <td colspan="6" class="p-6 text-center text-slate-400">
                Tidak ada data pesanan yang ditemukan.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const selectedProduct = ref("all")
const selectedStatus = ref("PRODUCTION")

// 🛑 1. AMBIL INSTANCE SUPABASE UNTUK MENGAMBIL TOKEN AKTIF
const { $supabase } = useNuxtApp()

// 🛑 2. GUNAKAN USEFETCH DENGAN MENYERTAKAN HEADER AUTHORIZATION
const { data: response, refresh } = await useAsyncData(
  "vendor-report",
  async () => {
    // 1. Ambil token Supabase secara asinkron
    const {
      data: { session },
    } = await $supabase.auth.getSession()
    const token = session?.access_token

    // 2. Panggil API menggunakan $fetch dengan menyertakan header Authorization
    return await $fetch("/api/dashboard/reports/vendor", {
      method: "GET",
      query: {
        productId: selectedProduct.value,
        status: selectedStatus.value,
      },
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
  },
  {
    // Watch agar data otomatis ter-refresh saat user mengubah pilihan filter dropdown
    watch: [selectedProduct, selectedStatus],
  },
)

const reportData = computed(() => response.value?.data)
const productsList = computed(() => response.value?.data.products || [])

const { generateVendorPdf } = useVendorPdf()

const calculateSizeSummary = (
  orders: Array<{ size?: string | null; quantity?: number | null }>,
) => {
  const summary: Record<string, number> = {}

  for (const order of orders) {
    const qty = Number(order.quantity || 0)
    if (!order.size || qty <= 0) continue

    const sizes = order.size
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean)

    if (sizes.length === 0) continue

    // Jika jumlah elemen hasil split sama dengan quantity (misal "L, M, XXL" untuk qty 3, atau "M, M" untuk qty 2)
    if (sizes.length === qty) {
      for (const sz of sizes) {
        summary[sz] = (summary[sz] || 0) + 1
      }
    } else if (sizes.length === 1) {
      // 1 ukuran untuk banyak qty (misal "L" untuk qty 3)
      summary[sizes[0]] = (summary[sizes[0]] || 0) + qty
    } else {
      // Fallback jika jumlah ukuran tidak sama dengan qty
      const base = Math.floor(qty / sizes.length)
      let rem = qty % sizes.length
      for (const sz of sizes) {
        summary[sz] = (summary[sz] || 0) + base + (rem-- > 0 ? 1 : 0)
      }
    }
  }

  return summary
}

const computedSizeBreakdown = computed(() => {
  const orders = reportData.value?.orders || []
  if (orders.length > 0) {
    return calculateSizeSummary(
      orders.map((order: any) => ({
        size: order.size,
        quantity: order.quantity,
      })),
    )
  }
  return reportData.value?.summary.sizeBreakdown || {}
})

const handleExportPDF = () => {
  if (!reportData.value) return

  const currentDate = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  const productTitle =
    selectedProduct.value === "all"
      ? "Semua Produk"
      : productsList.value.find((p: any) => p.id === selectedProduct.value)
          ?.title || "Produk Terpilih"

  const formattedOrders = reportData.value.orders.map((order: any) => ({
    invoiceNumber: `#${order.invoiceNumber}`,
    productTitle: order.productTitle || productTitle,
    size: order.size || "-",
    color: order.color || null,
    quantity: order.quantity,
  }))

  generateVendorPdf({
    productName: productTitle,
    status: selectedStatus.value,
    period: currentDate,
    totalOrder: reportData.value.summary.totalOrders,
    totalQty: reportData.value.summary.totalQty,
    sizes: computedSizeBreakdown.value,
    colors: reportData.value.summary.colorBreakdown,
    orders: formattedOrders,
  })
}

const getStatusBadge = (status: string) => {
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
    case "cancelled":
      return "bg-rose-100 text-rose-700"
    default:
      return "bg-slate-100 text-slate-700"
  }
}
</script>
