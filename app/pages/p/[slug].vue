<template>
  <div>
    <Alert :alert="alert" />

    <div v-if="isLoading">
      <LoadingAppPage />
    </div>
    <div v-else class="min-h-screen bg-slate-50 py-5">
      <div class="mx-auto max-w-6xl px-4">
        <button
          class="bg-blue-600 text-white p-2 mb-8 rounded-xl flex justify-center items-center cursor-pointer gap-2 hover:bg-blue-700 transition"
          @click="navigateTo('/')"
        >
          <Icon name="mdi:arrow-left" size="20" />
          <p>Kembali</p>
        </button>
        <div class="grid gap-10 lg:grid-cols-2">
          <!-- Image -->
          <div
            class="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200"
          >
            <img
              :src="productBySlug?.image!!"
              :alt="productBySlug?.title"
              class="h-full w-full object-cover"
            />
          </div>

          <!-- Content -->
          <div class="flex flex-col justify-between">
            <div>
              <h1 class="mt-5 text-4xl font-bold text-slate-900">
                {{ productBySlug?.title }}
              </h1>

              <div class="mt-6 text-4xl font-bold text-blue-600">
                {{ formatCurrency(productBySlug?.price as number) }}
              </div>

              <div class="mt-8 space-y-4">
                <div
                  class="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
                  :class="deadlineStatus?.class"
                >
                  <span>⏳</span>
                  {{ deadlineStatus?.text }}
                </div>
                <div
                  class="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
                >
                  <span class="text-slate-500">Deadline</span>

                  <span class="font-semibold text-slate-900">
                    {{ formatDate(productBySlug?.deadline) }}
                  </span>
                </div>

                <div
                  class="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
                >
                  <span class="text-slate-500"> Metode Pembayaran </span>

                  <span class="font-semibold text-slate-900">
                    {{
                      productBySlug?.paymentMode === "FULL_PAYMENT"
                        ? "Full Payment"
                        : "DP"
                    }}
                  </span>
                </div>

                <div
                  v-if="productBySlug?.dpPercent"
                  class="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
                >
                  <span class="text-slate-500"> Minimal DP </span>

                  <span class="font-semibold text-slate-900">
                    {{ productBySlug?.dpPercent }}%
                  </span>
                </div>
              </div>
            </div>

            <button
              v-if="
                productBySlug?.status === 'CLOSED' ||
                (deadlineStatus &&
                  deadlineStatus.text?.includes('Berakhir')) === false
              "
              class="mt-8 rounded-2xl bg-slate-300 px-6 py-4 text-lg font-semibold text-white transition cursor-not-allowed"
              disabled
            >
              Pre-Order Ditutup
            </button>

            <button
              v-else
              class="mt-8 rounded-2xl bg-blue-600 px-6 py-4 text-lg font-semibold text-white transition hover:bg-blue-700 cursor-pointer"
              @click="openOrderModal"
            >
              Pesan Sekarang
            </button>
          </div>
        </div>

        <!-- Description -->
        <section
          class="mt-10 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
        >
          <h2 class="text-2xl font-bold text-slate-900">Deskripsi Produk</h2>

          <p class="mt-5 whitespace-pre-line text-slate-600">
            {{ productBySlug?.description }}
          </p>
        </section>

        <!-- Payment -->
        <section
          class="mt-8 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
        >
          <h2 class="text-2xl font-bold text-slate-900">
            Informasi Pembayaran
          </h2>

          <div class="mt-6 grid gap-5 md:grid-cols-3">
            <div class="rounded-2xl bg-slate-50 p-5">
              <p class="text-sm text-slate-500">Bank</p>

              <p class="mt-2 font-semibold text-slate-900">
                {{ productBySlug?.bankName }}
              </p>
            </div>

            <div class="rounded-2xl bg-slate-50 p-5">
              <p class="text-sm text-slate-500">Nomor Rekening</p>

              <p class="mt-2 font-semibold text-slate-900">
                {{ productBySlug?.bankAccount }}
              </p>
            </div>

            <div class="rounded-2xl bg-slate-50 p-5">
              <p class="text-sm text-slate-500">Atas Nama</p>

              <p class="mt-2 font-semibold text-slate-900">
                {{ productBySlug?.bankOwner }}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>

    <Transition name="fade">
      <div
        v-if="isOrderModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      >
        <div
          class="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
        >
          <div class="flex items-start justify-between gap-4">
            <div>
              <h2 class="text-xl font-bold text-slate-900">
                Pesan {{ productBySlug?.title }}
              </h2>
              <p class="mt-1 text-sm text-slate-500">
                Isi data berikut untuk mengirimkan pesanan Anda.
              </p>
            </div>
            <button
              class="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
              @click="closeOrderModal"
            >
              ✕
            </button>
          </div>

          <form class="mt-6 space-y-4" @submit.prevent="submitOrder">
            <div class="grid gap-4 md:grid-cols-2">
              <div>
                <label class="mb-1 block text-sm font-medium text-slate-700">
                  Nama lengkap
                </label>
                <input
                  v-model="orderForm.customerName"
                  type="text"
                  required
                  class="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
                  placeholder="Contoh: Budi Santoso"
                />
              </div>

              <div>
                <label class="mb-1 block text-sm font-medium text-slate-700">
                  Nomor WhatsApp
                </label>
                <input
                  v-model="orderForm.customerPhone"
                  type="tel"
                  required
                  class="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
                  placeholder="Contoh: 081234567890"
                />
              </div>
            </div>

            <div>
              <label class="mb-1 block text-sm font-medium text-slate-700">
                Alamat lengkap
              </label>
              <textarea
                v-model="orderForm.customerAddress"
                rows="3"
                required
                class="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
                placeholder="Tuliskan alamat penerima"
              />
            </div>

            <div class="grid gap-4 md:grid-cols-3">
              <div>
                <div>
                  <div class="mb-1 flex items-center justify-between text-sm">
                    <label class="font-medium text-slate-700">Ukuran</label>
                    <span class="text-xs text-slate-500">
                      Terpilih: {{ totalSelectedQty }} /
                      {{ orderForm.quantity || 1 }} pcs
                    </span>
                  </div>

                  <div class="flex flex-wrap gap-2">
                    <div
                      v-for="sz in availableSizes"
                      :key="sz"
                      class="inline-flex items-center rounded-xl border transition"
                      :class="
                        (sizeCounts[sz] || 0) > 0
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-700'
                      "
                    >
                      <button
                        type="button"
                        class="px-3 py-2 text-sm font-semibold cursor-pointer"
                        @click="addSize(sz)"
                      >
                        {{ sz }}
                        <span
                          v-if="(sizeCounts[sz] || 0) > 0"
                          class="ml-1 rounded-full bg-blue-600 px-1.5 py-0.5 text-xs text-white"
                        >
                          {{ sizeCounts[sz] }}
                        </span>
                      </button>

                      <button
                        v-if="
                          orderForm.quantity > 1 && (sizeCounts[sz] || 0) > 0
                        "
                        type="button"
                        class="border-l border-blue-200 px-2 py-2 text-xs font-bold hover:bg-blue-100 cursor-pointer"
                        title="Kurangi ukuran ini"
                        @click="removeSize(sz)"
                      >
                        −
                      </button>
                    </div>
                  </div>

                  <p class="mt-1.5 text-xs text-slate-500">
                    Rincian:
                    {{
                      formattedSizeSummary ||
                      "Klik ukuran sesuai jumlah pesanan"
                    }}
                  </p>
                </div>
              </div>

              <div>
                <label class="mb-1 block text-sm font-medium text-slate-700">
                  Warna
                </label>
                <select
                  v-model="orderForm.color"
                  required
                  class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 cursor-pointer"
                >
                  <option value="" disabled selected>Pilih warna</option>
                  <option
                    v-for="colorOption in productBySlug?.colors || []"
                    :key="colorOption"
                    :value="colorOption"
                  >
                    {{ colorOption }}
                  </option>
                </select>
              </div>

              <div>
                <label class="mb-1 block text-sm font-medium text-slate-700">
                  Jumlah
                </label>
                <input
                  v-model.number="orderForm.quantity"
                  type="number"
                  min="1"
                  required
                  class="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            <div class="rounded-2xl bg-slate-50 p-4">
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-500"
                  >Pembayaran yang harus dibayar</span
                >
                <span class="text-lg font-semibold text-slate-900">
                  {{ formatCurrency(estimatedPaymentAmount) }}
                </span>
              </div>
              <p class="mt-2 text-sm text-slate-500">
                {{ paymentInfoText }}
              </p>
            </div>

            <div
              v-if="productBySlug?.paymentMode === 'DOWN_PAYMENT'"
              class="rounded-2xl border border-slate-200 p-4"
            >
              <p class="text-sm font-semibold text-slate-700">
                Pilih metode pembayaran
              </p>
              <div class="mt-3 flex flex-col gap-3 sm:flex-row">
                <label
                  class="flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-200 px-3 py-2"
                >
                  <input
                    v-model="orderForm.paymentType"
                    type="radio"
                    value="FULL"
                  />
                  <span class="text-sm text-slate-700">Full Payment</span>
                </label>
                <label
                  class="flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-200 px-3 py-2"
                >
                  <input
                    v-model="orderForm.paymentType"
                    type="radio"
                    value="DP"
                  />
                  <span class="text-sm text-slate-700">DP</span>
                </label>
              </div>
            </div>

            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                class="rounded-2xl border border-slate-300 px-4 py-3 font-medium text-slate-700 transition hover:bg-slate-50 cursor-pointer"
                @click="closeOrderModal"
              >
                Batal
              </button>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="rounded-2xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400 cursor-pointer"
              >
                {{ isSubmitting ? "Mengirim..." : "Konfirmasi Pesanan" }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import type { Product } from "@prisma/client"

import { formatCurrency, formatDate } from "~/utils/"

const route = useRoute()
const slug = route.params.slug
const productBySlug = ref<Product | null>(null)
const isLoading = ref<boolean>(true)
const isOrderModalOpen = ref(false)
const isSubmitting = ref(false)
const { alert, showAlert } = useAlert()

const { getDeadlineStatus } = useDeadline()

const defaultOrderForm = {
  customerName: "",
  customerPhone: "",
  customerAddress: "",
  size: "",
  color: "",
  quantity: 1,
  paymentType: "FULL",
}

const orderForm = ref({ ...defaultOrderForm })

const deadlineStatus = computed(() => {
  if (!productBySlug.value) return null

  // 🛑 JIKA STATUS CLOSED, ABAIKAN DEADLINE DAN PAKSA TAMPILAN JADI DITUTUP
  if (productBySlug.value.status === "CLOSED") {
    return {
      text: "Pre-order Telah Ditutup",
      class: "bg-red-100 text-red-700 font-semibold",
    }
  }

  // Jika masih ACTIVE, jalankan fungsi getDeadlineStatus seperti biasa
  return getDeadlineStatus(productBySlug.value.deadline)
})

const estimatedPaymentAmount = computed(() => {
  const price = productBySlug.value?.price ?? 0
  const quantity = Number(orderForm.value.quantity || 1)
  const total = price * quantity

  if (
    orderForm.value.paymentType === "DP" &&
    productBySlug.value?.paymentMode === "DOWN_PAYMENT"
  ) {
    const dpPercent = Number(productBySlug.value?.dpPercent ?? 50)
    return Math.round((total * dpPercent) / 100)
  }

  return total
})

const paymentInfoText = computed(() => {
  if (!productBySlug.value) return "Silakan pilih metode pembayaran."

  if (productBySlug.value.paymentMode === "FULL_PAYMENT") {
    return "Produk ini hanya menerima pembayaran full."
  }

  if (orderForm.value.paymentType === "DP") {
    const dpPercent = Number(productBySlug.value.dpPercent ?? 50)
    return `Anda membayar DP sebesar ${dpPercent}% dari total pesanan.`
  }

  return "Anda membayar penuh sesuai total pesanan."
})

const openOrderModal = () => {
  isOrderModalOpen.value = true
}

const closeOrderModal = () => {
  isOrderModalOpen.value = false
  orderForm.value = { ...defaultOrderForm }
}

const availableSizes = ["S", "M", "L", "XL", "XXL"]
const sizeCounts = ref<Record<string, number>>({})

const totalSelectedQty = computed(() =>
  Object.values(sizeCounts.value).reduce((sum, n) => sum + n, 0),
)

const formattedSizeSummary = computed(() => {
  const entries = Object.entries(sizeCounts.value).filter(([, qty]) => qty > 0)
  if (entries.length === 0) return ""
  // Jika semua sama dan jumlahnya sesuai quantity, cukup tampilkan ukuran tersebut atau format ringkas
  if (entries.length === 1) {
    const [sz, qty] = entries[0]
    return qty > 1 ? `${sz} (${qty}x)` : sz
  }
  return entries
    .map(([sz, qty]) => (qty > 1 ? `${sz} (${qty}x)` : sz))
    .join(", ")
})

// Format string bersih untuk dikirim ke orderForm.size (misal "M, M" atau "M, L, M")
const rawSizeString = computed(() => {
  const list: string[] = []
  for (const [sz, qty] of Object.entries(sizeCounts.value)) {
    for (let i = 0; i < qty; i++) list.push(sz)
  }
  return list.join(", ")
})

watch(rawSizeString, (val) => {
  orderForm.value.size = val
})


// Jika quantity dikurangi manual oleh buyer, pangkas kelebihan ukuran dari akhir
watch(
  () => orderForm.value.quantity,
  (newQty) => {
    const target = Math.max(1, Number(newQty || 1))
    let excess = totalSelectedQty.value - target
    if (excess <= 0) return

    for (const sz of [...availableSizes].reverse()) {
      const current = sizeCounts.value[sz] || 0
      if (current > 0) {
        const reduceBy = Math.min(current, excess)
        sizeCounts.value[sz] = current - reduceBy
        excess -= reduceBy
        if (excess === 0) break
      }
    }
  },
)

const addSize = (sz: string) => {
  const target = Math.max(1, Number(orderForm.value.quantity || 1))
  if (target === 1) {
    sizeCounts.value = { [sz]: 1 }
    return
  }
  if (totalSelectedQty.value < target) {
    sizeCounts.value[sz] = (sizeCounts.value[sz] || 0) + 1
  }
}

const removeSize = (sz: string) => {
  const current = sizeCounts.value[sz] || 0
  if (current > 0) {
    sizeCounts.value[sz] = current - 1
  }
}

const submitOrder = async () => {
  if (!productBySlug.value) return

  isSubmitting.value = true

  try {
    const payload = {
      productId: productBySlug.value.id,
      customerName: orderForm.value.customerName.trim(),
      customerPhone: orderForm.value.customerPhone.trim(),
      customerAddress: orderForm.value.customerAddress.trim(),
      size: orderForm.value.size.trim(),
      color: orderForm.value.color.trim(),
      quantity: Number(orderForm.value.quantity),
      paymentType: orderForm.value.paymentType,
    }

    const response = await $fetch<{
      success: boolean
      message: string
      data: { invoiceNumber: string }
    }>("/api/orders", {
      method: "POST",
      body: payload,
    })

    showAlert("success", "Pesanan berhasil dibuat", response.message)
    closeOrderModal()
    await navigateTo(`/invoice?invoice=${response.data.invoiceNumber}`)
  } catch (error: any) {
    console.error(error)
    showAlert(
      "error",
      "Gagal membuat pesanan",
      error?.data?.message || error?.message || "Silakan coba lagi.",
    )
  } finally {
    isSubmitting.value = false
  }
}

const getProductBySlug = async () => {
  try {
    const { data } = await useFetch<{
      success: boolean
      data: Product
    }>(`/api/products/${slug}`)

    productBySlug.value = data.value?.data ?? null
    console.log(data.value?.data)

    if (productBySlug.value?.paymentMode === "DOWN_PAYMENT") {
      orderForm.value.paymentType = "FULL"
    } else {
      orderForm.value.paymentType = "FULL"
    }
  } catch (error) {
    console.error(error)
    return null
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  getProductBySlug()
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
