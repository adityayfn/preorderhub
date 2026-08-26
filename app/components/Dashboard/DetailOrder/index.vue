<template lang="">
  <div class="h-full w-full max-w-xl overflow-y-auto bg-white p-6 shadow-2xl">
    <div class="flex items-start justify-between gap-4">
      <div>
        <p
          class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600"
        >
          Detail Order
        </p>
        <h3 class="mt-1 text-xl font-semibold text-slate-900">
          {{ props.order.invoiceNumber }}
        </h3>
      </div>
      <button
        class="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
        @click="emit('close')"
      >
        ✕
      </button>
    </div>

    <div class="mt-6 space-y-5">
      <div class="rounded-2xl bg-slate-50 p-4">
        <div class="flex items-center justify-between">
          <span class="text-sm text-slate-500">Customer</span>
          <span class="font-semibold text-slate-900">
            {{ props.order.customerName }}
          </span>
        </div>
        <div class="mt-3 flex items-center justify-between">
          <span class="text-sm text-slate-500">WhatsApp</span>
          <span class="font-semibold text-slate-900">
            {{ props.order.customerPhone }}
          </span>
        </div>
        <div class="mt-3 flex items-center justify-between">
          <span class="text-sm text-slate-500">Alamat</span>
          <span class="max-w-[60%] text-right font-semibold text-slate-900">
            {{ props.order.customerAddress }}
          </span>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 p-4">
        <p
          class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500"
        >
          Ringkasan
        </p>
        <div class="mt-4 space-y-3 text-sm text-slate-600">
          <div class="flex items-center justify-between">
            <span>Produk</span>
            <span class="font-semibold text-slate-900">
              {{ props.order.productTitle }}
            </span>
          </div>
          <div class="flex items-center justify-between">
            <span>Ukuran</span>
            <span class="font-semibold text-slate-900">
              {{ props.order.size }}
            </span>
          </div>
          <div class="flex items-center justify-between">
            <span>Warna</span>
            <span class="font-semibold text-slate-900">
              {{ props.order.color || "-" }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span>Qty</span>
            <span class="font-semibold text-slate-900">
              {{ props.order.quantity }}
            </span>
          </div>
          <div class="flex items-center justify-between">
            <span>Harga / pcs</span>
            <span class="font-semibold text-slate-900">
              {{ formatCurrency(props.order.productPrice) }}
            </span>
          </div>
        </div>
      </div>
      <div class="rounded-2xl border border-slate-200 p-4">
        <p
          class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500"
        >
          Pembayaran
        </p>

        <div class="mt-4 space-y-3 text-sm">
          <div class="flex items-center justify-between">
            <span class="text-slate-500">Tipe Pembayaran</span>
            <span class="font-semibold text-slate-900">
              {{ props.order.paymentType }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-slate-500">Total</span>
            <span class="font-semibold text-slate-900">
              {{ formatCurrency(props.order.totalAmount) }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-slate-500">Sudah dibayar</span>
            <span class="font-semibold text-emerald-600">
              {{ formatCurrency(props.order.paidAmount) }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-slate-500">Sisa</span>
            <span class="font-semibold text-amber-600">
              {{ formatCurrency(props.order.remainingAmount) }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-slate-500">Status</span>
            <span class="font-semibold text-slate-900">
              {{ props.order.paymentStatus }}
            </span>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 p-4">
        <p
          class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500"
        >
          Bukti Pembayaran
        </p>
        <div v-if="paymentWithProof?.proofImage" class="mt-4 space-y-3">
          <div class="rounded-2xl border border-slate-200 p-3">
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold uppercase text-slate-900">
                {{ paymentWithProof.status }}
              </span>
              <span class="text-sm text-slate-500">
                {{ formatCurrency(paymentWithProof.amount) }}
              </span>
            </div>
            <img
              :src="paymentWithProof.proofImage"
              alt="Bukti transfer"
              class="mt-3 h-full w-full rounded-2xl border border-slate-200 object-cover"
            />

            <!-- Tombol Aksi Verifikasi dengan UX Modern -->
            <div
              class="mt-4 flex gap-3"
              v-if="paymentWithProof.status?.toUpperCase() === 'PENDING'"
            >
              <!-- Tombol Approve -->
              <button
                type="button"
                class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                :disabled="props.isSubmitting"
                @click="openVerificationModal('APPROVED')"
              >
                <!-- Spinner Loading -->
                <svg
                  v-if="loadingAction === 'APPROVED'"
                  class="h-4 w-4 animate-spin text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  ></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <!-- Ikon Centang Standar -->
                <svg
                  v-else
                  class="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>{{
                  loadingAction === "APPROVED" ? "Memproses..." : "Approve"
                }}</span>
              </button>

              <!-- Tombol Reject -->
              <button
                type="button"
                class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-rose-700 hover:shadow active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                :disabled="props.isSubmitting"
                @click="openVerificationModal('REJECTED')"
              >
                <!-- Spinner Loading -->
                <svg
                  v-if="loadingAction === 'REJECTED'"
                  class="h-4 w-4 animate-spin text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  ></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <!-- Ikon Silang Standar -->
                <svg
                  v-else
                  class="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
                <span>{{
                  loadingAction === "REJECTED" ? "Memproses..." : "Reject"
                }}</span>
              </button>
            </div>
          </div>
        </div>
        <div v-else class="mt-4 text-sm text-slate-500">
          Belum ada bukti pembayaran.
        </div>
      </div>
    </div>

    <ConfirmationModal
      v-model="isConfirmModalOpen"
      :title="confirmationTitle"
      :description="confirmationDescription"
      :confirm-text="confirmationActionText"
      :danger="selectedVerificationStatus === 'REJECTED'"
      @confirm="confirmVerification"
    />
  </div>
</template>

<script setup lang="ts">
import type { Prisma } from "@prisma/client"

type OrderWithRelations = Prisma.OrderGetPayload<{
  include: {
    product: true
    payments: true
  }
}>

const props = defineProps<{
  order: OrderWithRelations
  isSubmitting?: boolean
  loadingAction?: "APPROVED" | "REJECTED" | null
}>()

const emit = defineEmits<{
  (e: "close"): void
  (
    e: "verify-payment",
    paymentId: string,
    status: "APPROVED" | "REJECTED",
  ): void
  (e: "verifyPayment", paymentId: string, status: "APPROVED" | "REJECTED"): void
}>()

const isConfirmModalOpen = ref(false)
const selectedVerification = ref<{
  paymentId: string
  status: "APPROVED" | "REJECTED"
} | null>(null)

const selectedVerificationStatus = computed(
  () => selectedVerification.value?.status ?? null,
)

const confirmationTitle = computed(() => {
  if (selectedVerificationStatus.value === "APPROVED") {
    return "Approve pembayaran?"
  }

  if (selectedVerificationStatus.value === "REJECTED") {
    return "Tolak pembayaran?"
  }

  return "Konfirmasi verifikasi"
})

const confirmationDescription = computed(() => {
  if (selectedVerificationStatus.value === "APPROVED") {
    return "Pembayaran akan disetujui dan customer dapat melanjutkan proses berikutnya."
  }

  if (selectedVerificationStatus.value === "REJECTED") {
    return "Pembayaran akan ditolak dan perlu diupload ulang oleh customer."
  }

  return "Apakah Anda yakin ingin melanjutkan?"
})

const confirmationActionText = computed(() => {
  if (selectedVerificationStatus.value === "APPROVED") return "Approve"
  if (selectedVerificationStatus.value === "REJECTED") return "Tolak"
  return "Konfirmasi"
})

const openVerificationModal = (status: "APPROVED" | "REJECTED") => {
  if (!paymentWithProof.value?.id) return

  selectedVerification.value = {
    paymentId: paymentWithProof.value.id,
    status,
  }

  isConfirmModalOpen.value = true
}

const confirmVerification = () => {
  if (!selectedVerification.value) return

  emit(
    "verify-payment",
    selectedVerification.value.paymentId,
    selectedVerification.value.status,
  )
  emit(
    "verifyPayment",
    selectedVerification.value.paymentId,
    selectedVerification.value.status,
  )
  selectedVerification.value = null
  isConfirmModalOpen.value = false
}

const paymentWithProof = computed(() => {
  return props.order.payments?.find((payment) => payment.proofImage) ?? null
})

const currentPayment = computed(() => {
  return props.order.payments[0] ?? null
})
</script>

<style lang=""></style>
