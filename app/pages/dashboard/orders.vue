<template>
  <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
    <div
      class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
    >
      <div>
        <h2 class="text-lg font-semibold text-slate-900">Orders</h2>
        <p class="mt-1 text-sm text-slate-500">
          Pantau status pesanan dan verifikasi pembayaran pelanggan.
        </p>
      </div>

      <!-- Area Filter & Search -->
      <div class="flex flex-col sm:flex-row gap-3">
        <!-- Input Search Universal -->
        <div class="relative">
          <span
            class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </span>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari invoice, nama, produk..."
            class="w-full sm:w-64 rounded-xl border border-slate-300 bg-slate-50 pl-9 pr-4 py-2 text-sm outline-none text-slate-700 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <!-- Filter Pembayaran -->
        <select
          v-model="orderFilter"
          class="rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none bg-slate-50 text-slate-700 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 cursor-pointer"
        >
          <option value="all">Semua Status Pembayaran</option>
          <option value="PENDING">Pending</option>
          <option value="PAID">Paid</option>
          <option value="REJECTED">Rejected</option>
          <option value="PARTIAL">Partial</option>
        </select>

        <!-- Filter Status Order -->
        <select
          v-model="orderStatusFilter"
          class="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none text-slate-700 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 cursor-pointer"
        >
          <option value="all">Semua Status Order</option>
          <option value="WAITING_PAYMENT">Menunggu Pembayaran</option>
          <option value="PRODUCTION">Produksi</option>
          <option value="READY">Siap</option>
          <option value="SHIPPING">Dikirim</option>
          <option value="COMPLETED">Selesai</option>
          <option value="CANCELLED">Dibatalkan</option>
        </select>
      </div>
    </div>

    <!-- Table Orders -->
    <div class="mt-6 overflow-x-auto rounded-xl border border-slate-200">
      <table class="min-w-full text-left text-sm">
        <thead
          class="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200"
        >
          <tr>
            <th class="px-4 py-3.5">Invoice</th>
            <th class="px-4 py-3.5">Customer</th>
            <th class="px-4 py-3.5">Produk</th>
            <th class="px-4 py-3.5">Total</th>
            <th class="px-4 py-3.5">Full / DP</th>
            <th class="px-4 py-3.5">Pembayaran</th>
            <th class="px-4 py-3.5 text-center">Status</th>
            <th class="px-4 py-3.5 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-if="isFetchingData">
            <td
              colspan="7"
              class="px-4 py-8 text-center text-sm text-slate-500"
            >
              Sedang memuat data.
            </td>
          </tr>
          <template v-else-if="filteredOrders.length > 0">
            <tr
              v-for="order in filteredOrders"
              :key="order.id"
              class="cursor-pointer transition hover:bg-slate-50/80"
              @click="openOrderDrawer(order)"
            >
              <td class="px-4 py-3.5 font-semibold text-slate-900">
                {{ order.invoiceNumber }}
              </td>
              <td class="px-4 py-3.5">
                <div class="font-medium text-slate-900">
                  {{ order.customerName }}
                </div>
                <div class="text-xs text-slate-400">
                  {{ order.customerPhone }}
                </div>
              </td>
              <td class="px-4 py-3.5 text-slate-700 font-medium">
                {{ order.productTitle }}
              </td>
              <td class="px-4 py-3.5 text-slate-900 font-semibold">
                {{ formatCurrency(order.totalAmount) }}
              </td>
              <td class="px-4 py-3.5 text-slate-900 font-semibold">
                {{ order.paymentType }}
              </td>

              <td class="px-4 py-3.5">
                <span
                  class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
                  :class="{
                    'bg-emerald-100 text-emerald-700':
                      order.paymentStatus === 'PAID' ||
                      order.paymentStatus === 'SUCCESS',
                    'bg-amber-100 text-amber-700':
                      order.paymentStatus === 'PENDING',
                    'bg-slate-100 text-slate-700':
                      order.paymentStatus !== 'PAID' &&
                      order.paymentStatus !== 'PENDING' &&
                      order.paymentStatus !== 'SUCCESS',
                  }"
                >
                  {{ order.paymentStatus }}
                </span>
              </td>
              <td class="px-4 py-3.5">
                <span
                  class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
                  :class="{
                    'bg-emerald-100 text-emerald-700':
                      order.orderStatus === 'COMPLETED' ||
                      order.orderStatus === 'SUCCESS',
                    'bg-blue-100 text-blue-700':
                      order.orderStatus === 'PROCESSING' ||
                      order.orderStatus === 'PENDING' ||
                      order.orderStatus === 'PRODUCTION' ||
                      order.orderStatus === 'READY' ||
                      order.orderStatus === 'SHIPPING',
                    'bg-rose-100 text-rose-700':
                      order.orderStatus === 'CANCELLED',
                    'bg-slate-100 text-slate-700': ![
                      'COMPLETED',
                      'SUCCESS',
                      'PROCESSING',
                      'PENDING',
                      'PRODUCTION',
                      'READY',
                      'SHIPPING',
                      'CANCELLED',
                    ].includes(order.orderStatus),
                  }"
                >
                  {{ order.orderStatus }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-center" @click.stop>
                <span
                  v-if="order.paymentStatus === 'REJECTED'"
                  class="text-md font-medium text-rose-500"
                >
                  Ditolak
                </span>
                <!-- Jika status pembayaran PENDING, arahkan untuk cek pembayaran -->
                <button
                  v-else-if="order.paymentStatus === 'PENDING'"
                  @click="openOrderDrawer(order)"
                  class="rounded-xl border border-amber-200 bg-amber-50/50 px-3 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-100 cursor-pointer shadow-sm"
                >
                  Cek Pembayaran
                </button>

                <!-- Jika pembayaran sudah aman, jalankan tombol progres produksi -->
                <button
                  v-else-if="nextOrderAction(order)"
                  @click="
                    updateOrderStatus(order.id, nextOrderAction(order)!.status)
                  "
                  :disabled="isUpdatingOrder && updatingOrderId === order.id"
                  class="rounded-xl border border-blue-200 bg-blue-50/50 px-3 py-1.5 text-xs font-semibold text-blue-600 transition hover:bg-blue-100 cursor-pointer shadow-sm"
                >
                  {{
                    isUpdatingOrder && updatingOrderId === order.id
                      ? "Tunggu..."
                      : nextOrderAction(order)!.label
                  }}
                </button>

                <!-- Jika sudah selesai semuanya -->
                <span v-else class="text-xs text-slate-400 italic"
                  >Selesai</span
                >
              </td>
            </tr>
          </template>
          <template v-else>
            <tr>
              <td
                colspan="7"
                class="px-4 py-8 text-center text-sm text-slate-400"
              >
                Tidak ada data pesanan yang cocok dengan pencarian atau filter.
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <!-- Drawer Order Detail -->
    <div
      v-if="selectedOrder"
      class="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
    >
      <DashboardDetailOrder
        :order="selectedOrder"
        :is-submitting="isSubmitting"
        :loading-action="loadingAction"
        @close="selectedOrder = null"
        @verifyPayment="verifyPayment"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from "vue"
import { formatCurrency } from "~/utils/"

const props = defineProps<{ user: any }>()
const { showAlert } = useAlert()
const orders = ref<any[]>([])
const searchQuery = ref("")
const orderFilter = ref("all")
const orderStatusFilter = ref("all")
const selectedOrder = ref<any | null>(null)
const isFetchingData = ref<boolean>(true)

const loadOrders = async () => {
  if (!props.user?.email) return
  try {
    const res = await $fetch<{ success: boolean; data: any[] }>(
      "/api/dashboard/orders",
      {
        method: "POST",
        body: { email: props.user.email },
      },
    )
    orders.value = res.data || []
  } catch (error) {
    console.error("Gagal memuat orders:", error)
  } finally {
    isFetchingData.value = false
  }
}

watch(
  () => props.user?.email,
  (newEmail) => {
    if (newEmail) {
      loadOrders()
    }
  },
  { immediate: true },
)

const filteredOrders = computed(() => {
  return orders.value.filter((order) => {
    const matchesPayment =
      orderFilter.value === "all" || order.paymentStatus === orderFilter.value
    const matchesStatus =
      orderStatusFilter.value === "all" ||
      order.orderStatus === orderStatusFilter.value

    const query = searchQuery.value.toLowerCase().trim()
    const matchesSearch =
      !query ||
      order.invoiceNumber?.toLowerCase().includes(query) ||
      order.customerName?.toLowerCase().includes(query) ||
      order.customerPhone?.toLowerCase().includes(query) ||
      order.product?.title?.toLowerCase().includes(query)

    return matchesPayment && matchesStatus && matchesSearch
  })
})

const openOrderDrawer = (order: any) => {
  selectedOrder.value = order
}

const isUpdatingOrder = ref(false)
const updatingOrderId = ref<string | null>(null)

const updateOrderStatus = async (orderId: string, newStatus: string) => {
  if (isUpdatingOrder.value) return

  isUpdatingOrder.value = true
  updatingOrderId.value = orderId

  try {
    await $fetch(`/api/dashboard/orders/${orderId}/status`, {
      method: "PATCH",
      body: { status: newStatus },
    })

    showAlert("success", "Berhasil", "Status pesanan berhasil diperbarui.")
    await loadOrders()

    // Perbarui juga data pada selectedOrder jika drawer sedang terbuka
    if (selectedOrder.value && selectedOrder.value.id === orderId) {
      selectedOrder.value =
        orders.value.find((item) => item.id === orderId) || null
    }
  } catch (error) {
    console.error(error)
    showAlert("error", "Gagal", "Gagal memperbarui status pesanan.")
  } finally {
    isUpdatingOrder.value = false
    updatingOrderId.value = null
  }
}

const isSubmitting = ref(false)
const loadingAction = ref<"APPROVED" | "REJECTED" | null>(null)

const verifyPayment = async (
  paymentId: string,
  status: "APPROVED" | "REJECTED",
) => {
  if (!selectedOrder.value) return

  // 1. Nyalakan loading khusus untuk status (APPROVED/REJECTED) yang dipilih
  isSubmitting.value = true
  loadingAction.value = status

  try {
    await $fetch(
      `/api/dashboard/orders/${selectedOrder.value.id}/verify-payment`,
      {
        method: "POST",
        body: {
          paymentId,
          status,
        },
      },
    )

    showAlert(
      "success",
      "Pembayaran diverifikasi",
      "Status pembayaran berhasil diperbarui.",
    )

    const ordersRes = await $fetch<{ success: boolean; data: any[] }>(
      "/api/dashboard/orders",
      {
        method: "POST",
        body: { email: props.user?.email },
      },
    )

    orders.value = ordersRes.data || []
    selectedOrder.value =
      orders.value.find((item) => item.id === selectedOrder.value?.id) || null
  } catch (error) {
    console.error(error)
    showAlert("error", "Gagal verifikasi", "Silakan coba lagi.")
  } finally {
    // 2. Matikan loading setelah seluruh proses selesai
    isSubmitting.value = false
    loadingAction.value = null
  }
}

const nextOrderAction = (order: any) => {
  // Jika pembayaran masih pending, jangan berikan aksi produksi
  if (order.paymentStatus === "PENDING") return null

  switch (order.orderStatus) {
    case "WAITING_PAYMENT":
      return {
        label: "Mulai Produksi",
        status: "PRODUCTION",
      }
    case "PRODUCTION":
      return {
        label: "Tandai Ready",
        status: "READY",
      }
    case "READY":
      return {
        label: "Kirim Pesanan",
        status: "SHIPPING",
      }
    case "SHIPPING":
      return {
        label: "Selesaikan",
        status: "COMPLETED",
      }

    default:
      return null
  }
}
</script>
