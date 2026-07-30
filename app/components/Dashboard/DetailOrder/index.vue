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
              {{ props.order.product.title }}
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
        <div v-if="currentPayment?.proofImage" class="mt-4 space-y-3">
          <div class="rounded-2xl border border-slate-200 p-3">
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold text-slate-900">
                {{ paymentWithProof.status }}
              </span>
              <span class="text-sm text-slate-500">
                {{ formatCurrency(paymentWithProof.amount) }}
              </span>
            </div>
            <img
              :src="paymentWithProof.proofImage"
              alt="Bukti transfer"
              class="mt-3 h-full w-full rounded-2xl border border-slate-200"
            />
            <div
              class="mt-3 flex gap-2"
              v-if="paymentWithProof.status === 'PENDING'"
            >
              <button
                class="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                @click="emit('verify-payment', paymentWithProof.id, 'APPROVED')"
              >
                Approve
              </button>
              <button
                class="rounded-xl bg-rose-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
                @click="emit('verify-payment', paymentWithProof.id, 'REJECTED')"
              >
                Reject
              </button>
            </div>
          </div>
        </div>
        <div v-else class="mt-4 text-sm text-slate-500">
          Belum ada bukti pembayaran.
        </div>
      </div>
    </div>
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
}>()

const emit = defineEmits<{
  (e: "close"): void
  (
    e: "verify-payment",
    paymentId: string,
    status: "APPROVED" | "REJECTED",
  ): void
}>()

const paymentWithProof = computed(() =>
  props.order.payments?.find((payment) => payment.proofImage),
)
const currentPayment = computed(() => {
  return props.order.payments[0] ?? null
})
</script>
<style lang=""></style>
