<template>
  <div class="min-h-screen bg-slate-50 py-8">
    <Alert :alert="alert" />

    <div class="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4">
      <!-- Judul & Form Pencarian -->
      <div class="flex flex-col gap-2">
        <p
          class="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600"
        >
          PREORDERHUB
        </p>
        <h1 class="text-3xl font-bold text-slate-900">Cek Invoice</h1>
        <p class="text-sm text-slate-500">
          Masukkan nomor invoice untuk melihat status pembayaran dan mengirim
          bukti transfer.
        </p>
      </div>

      <div
        class="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
      >
        <input
          v-model="invoiceInput"
          type="text"
          class="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
          placeholder="Invoice / Order ID"
          @keyup.enter="loadOrder"
        />
        <button
          class="rounded-2xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
          :disabled="isLoading"
          @click="loadOrder"
        >
          {{ isLoading ? "Memuat..." : "Cek" }}
        </button>
      </div>

      <!-- State: Loading -->
      <div
        v-if="isLoading"
        class="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm"
      >
        Memuat data invoice...
      </div>

      <!-- State: Order Ditemukan -->
      <div v-else-if="order" class="flex flex-col gap-4">
        <!-- 1. Header Status (Selalu Tampil) -->
        <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <InvoiceHeaderStatus
            :paymentState="paymentState"
            :description="statusDescription"
          />
        </div>

        <!-- 2. Progress Stepper -->
        <div v-if="showProgress">
          <InvoiceProgress :steps="orderSteps" :current-step="currentStep" />
        </div>

        <!-- 3. Ringkasan Pesanan (Selalu Tampil) -->
        <InvoiceSummary
          :invoice-number="order.invoiceNumber"
          :product-title="order.product?.title ?? ''"
          :quantity="order.quantity"
          :total-amount="order.totalAmount"
          :payment-method-label="paymentMethodLabel"
          :payment-due-amount="paymentDueAmount"
          :remaining-amount="remainingAmount"
        />

        <!-- 4. Info Rekening Bank (Hanya PENDING) -->
        <div v-if="paymentState === 'PENDING'">
          <InvoicePaymentInfo
            :bank-account="order.product?.bankAccount ?? ''"
            :bank-name="order.product?.bankName ?? ''"
            :bank-owner="order.product?.bankOwner ?? ''"
            :whatsapp="order.product?.user?.whatsapp"
          />
        </div>

        <!-- 5. Upload Bukti Transfer -->
        <div
          v-if="needsUpload"
          class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p
            class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500"
          >
            Upload Bukti Transfer
          </p>

          <div
            class="mt-4 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center"
          >
            <div
              class="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-3xl text-blue-600"
            >
              ⬆
            </div>
            <p class="text-sm font-semibold text-slate-700">Upload Area</p>
            <p class="mt-1 text-sm text-slate-500">
              Pilih file gambar bukti transfer Anda.
            </p>

            <input
              ref="fileInputRef"
              type="file"
              accept="image/*"
              class="mt-4 block w-full text-sm text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
              @change="handleImageChange"
            />

            <div v-if="imagePreview" class="mt-4 w-full">
              <p class="mb-2 text-sm font-medium text-slate-700">Preview</p>
              <img
                :src="imagePreview"
                alt="Preview bukti transfer"
                class="h-40 w-full rounded-2xl object-cover"
              />
            </div>

            <button
              class="mt-4 rounded-2xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
              :disabled="isUploading || !imageFile"
              @click="uploadProof"
            >
              {{ isUploading ? "Mengupload..." : "Kirim Bukti Transfer" }}
            </button>
          </div>
        </div>

        <!-- 6. Riwayat Pembayaran -->
        <div
          v-if="paymentState === 'PENDING' && hasProof"
          class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p
            class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500"
          >
            Riwayat Pembayaran
          </p>

          <div v-if="paymentsList.length" class="mt-4 flex flex-col gap-3">
            <div
              v-for="payment in paymentsList"
              :key="payment.id"
              class="rounded-2xl border border-slate-200 p-4"
            >
              <div class="flex flex-col gap-2">
                <div class="flex items-center justify-between gap-3">
                  <span class="text-sm text-slate-500">Status</span>
                  <span class="text-sm font-medium text-slate-900">{{
                    payment.status
                  }}</span>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <span class="text-sm text-slate-500">Nominal</span>
                  <span class="text-sm font-medium text-slate-900">{{
                    formatCurrency(payment.amount)
                  }}</span>
                </div>
              </div>
              <img
                v-if="payment.proofImage"
                :src="payment.proofImage"
                alt="Bukti transfer"
                class="mt-4 h-40 w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>

        <!-- 7. Hubungi Admin (PAID & PARTIAL) -->
        <div
          v-if="paymentState === 'PAID' || paymentState === 'PARTIAL'"
          class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p class="font-semibold text-slate-900">Butuh bantuan?</p>
          <p class="mt-2 text-sm text-slate-500">
            Jika terdapat kesalahan data atau ingin menanyakan progres produksi,
            silakan hubungi admin melalui WhatsApp.
          </p>
          <a
            :href="`https://wa.me/${order.product?.user?.whatsapp}`"
            target="_blank"
            class="mt-5 inline-flex rounded-2xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Hubungi Penjual
          </a>
        </div>
      </div>

      <!-- State: Order Belum Dicari -->
      <div
        v-else
        class="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm"
      >
        Belum ada invoice yang dipilih. Silakan cek nomor invoice pada form di
        atas.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue"
import { useRoute } from "vue-router"
// Jika error import hapus ini dan gunakan auto-imports bawaan Nuxt jika ada.
import type { Prisma } from "@prisma/client"
import { uploadImage } from "~/utils/uploadImage"
import { formatCurrency } from "~/utils"

type OrderWithRelations = Prisma.OrderGetPayload<{
  include: {
    product: {
      include: {
        user: {
          select: {
            name: true
            whatsapp: true
          }
        }
      }
    }
    payments: true
  }
}>

const route = useRoute()
const { alert, showAlert } = useAlert()

// Refs
const invoiceInput = ref((route.query.invoice as string) || "")
const order = ref<OrderWithRelations | null>(null)
const isLoading = ref(false)
const isUploading = ref(false)
const imageFile = ref<File | null>(null)
const imagePreview = ref<string | null>(null)
const fileInputRef = ref<HTMLInputElement | null>(null) // Tambahan untuk reset input DOM

const latestPayment = ref<string>()
const latestOrder = ref<string>()

// --- COMPUTED PROPERTIES UNTUK DATA ---
const paymentState = computed(() => latestPayment.value || "UNPAID")
const paymentsList = computed(() => order.value?.payments ?? [])
const hasProof = computed(() => !!paymentsList.value[0]?.proofImage)

const paymentDueAmount = computed(() => {
  if (!order.value) return 0
  return order.value.payments?.[0]?.amount ?? order.value.totalAmount
})

const remainingAmount = computed(() => {
  if (!order.value) return 0
  return Math.max(0, order.value.remainingAmount ?? 0)
})

const paymentMethodLabel = computed(() => {
  if (!order.value?.product) return "Full Payment"
  if (order.value.product.paymentMode === "FULL_PAYMENT") return "Full Payment"
  return paymentDueAmount.value >= order.value.totalAmount
    ? "Full Payment"
    : "DP"
})

// --- COMPUTED PROPERTIES UNTUK TAMPILAN (UI LOGIC) ---
const statusDescription = computed(() => {
  switch (paymentState.value) {
    case "PENDING":
      return hasProof.value
        ? "Menunggu verifikasi admin"
        : "Upload bukti pembayaran agar segera di verifikasi admin"
    case "REJECTED":
      return "Pembayaran ditolak, pastikan sudah melakukan transfer dan mengupload bukti pembayaran!"
    case "PAID":
    case "PARTIAL":
      return "Pembayaran telah diverifikasi. Pesanan Anda sedang diproses."
    default:
      return ""
  }
})

const needsUpload = computed(() => {
  return (
    paymentState.value === "REJECTED" ||
    (paymentState.value === "PENDING" && !hasProof.value)
  )
})

const showProgress = computed(() => {
  return paymentState.value !== "REJECTED"
})

// --- METHOD & ACTIONS ---
const handleImageChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) {
    imagePreview.value = null
    imageFile.value = null
    return
  }
  imagePreview.value = URL.createObjectURL(file)
  imageFile.value = file
}

const loadOrder = async () => {
  const invoiceRef = invoiceInput.value.trim()
  if (!invoiceRef) {
    showAlert(
      "error",
      "Invoice belum diisi",
      "Masukkan nomor invoice atau ID order terlebih dahulu.",
    )
    return
  }

  isLoading.value = true
  order.value = null

  try {
    const response = await $fetch<{
      success: boolean
      data: OrderWithRelations
    }>(`/api/orders/${invoiceRef}`)
    order.value = response.data
    latestPayment.value = response.data.paymentStatus
    latestOrder.value = response.data.orderStatus
  } catch (error: any) {
    console.error(error)
    showAlert(
      "error",
      "Invoice tidak ditemukan",
      error?.data?.message || "Silakan cek kembali nomor invoice Anda.",
    )
  } finally {
    isLoading.value = false
  }
}

const uploadProof = async () => {
  if (!order.value || !imageFile.value) {
    showAlert(
      "error",
      "Bukti transfer belum dipilih",
      "Pilih file gambar terlebih dahulu.",
    )
    return
  }

  isUploading.value = true

  try {
    const uploadResult = await uploadImage(imageFile.value)
    const imageUrl = uploadResult.secure_url

    const response = await $fetch<{ success: boolean; message: string }>(
      `/api/orders/${order.value.id}/proof`,
      {
        method: "POST",
        body: { imageUrl },
      },
    )

    showAlert("success", "Bukti transfer dikirim", response.message)
    await loadOrder()

    // Reset file state dan input DOM
    imageFile.value = null
    imagePreview.value = null
    if (fileInputRef.value) fileInputRef.value.value = ""
  } catch (error: any) {
    console.error(error)
    showAlert(
      "error",
      "Gagal mengupload",
      error?.data?.message || error?.message || "Silakan coba lagi.",
    )
  } finally {
    isUploading.value = false
  }
}

// --- LOGIKA PROGRESS STEPPER ---
const orderSteps = [
  { key: "WAITING_PAYMENT", label: "Payment" },
  { key: "PRODUCTION", label: "Production" },
  { key: "READY", label: "Ready" },
  { key: "SHIPPING", label: "Shipping" },
  { key: "COMPLETED", label: "Completed" },
]

const currentStep = computed(() => {
  return orderSteps.findIndex((step) => step.key === latestOrder.value)
})

onMounted(() => {
  if (invoiceInput.value) loadOrder()
})
</script>
