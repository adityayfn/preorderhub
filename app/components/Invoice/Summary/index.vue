<template>
  <div
    class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-5"
  >
    <!-- Header -->
    <div class="flex items-center gap-2 text-slate-500">
      <Icon name="heroicons:document-text-solid" class="h-5 w-5" />
      <p class="text-sm font-semibold uppercase tracking-[0.2em]">
        Ringkasan Pesanan
      </p>
    </div>

    <div class="flex flex-col gap-4 text-sm text-slate-600">
      <!-- Section 1: Detail Pesanan -->
      <div class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-4">
          <span class="flex items-center gap-2">
            <Icon name="heroicons:hashtag" class="h-4 w-4 opacity-50" />
            Invoice
          </span>
          <span class="font-semibold text-slate-900">{{
            props.invoiceNumber ?? "-"
          }}</span>
        </div>
        <div class="flex items-start justify-between gap-4">
          <span class="flex items-center gap-2 mt-0.5">
            <Icon name="heroicons:shopping-bag" class="h-4 w-4 opacity-50" />
            Produk
          </span>
          <span class="font-semibold text-slate-900 text-right line-clamp-2">
            {{ props.productTitle ?? "-" }}
          </span>
        </div>
        <div class="flex items-center justify-between gap-4">
          <span class="flex items-center gap-2">
            <Icon name="heroicons:cube" class="h-4 w-4 opacity-50" />
            Qty
          </span>
          <span class="font-semibold text-slate-900"
            >{{ props.quantity ?? 0 }} pcs</span
          >
        </div>
      </div>

      <!-- Divider ala Struk -->
      <hr class="border-t-2 border-dashed border-slate-100" />

      <!-- Section 2: Detail Pembayaran -->
      <div class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-4">
          <span class="flex items-center gap-2">
            <Icon name="heroicons:credit-card" class="h-4 w-4 opacity-50" />
            Metode
          </span>
          <span
            class="rounded-md bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700"
          >
            {{ props.paymentMethodLabel }}
          </span>
        </div>

        <div class="flex items-center justify-between gap-4 pt-2">
          <span>Nominal Tagihan</span>
          <span class="font-bold text-slate-900 text-base">
            {{ formatCurrency(props.paymentDueAmount) }}
          </span>
        </div>
        <div class="flex items-center justify-between gap-4">
          <span>Sisa Pembayaran</span>
          <span class="font-semibold text-slate-500">
            {{ formatCurrency(props.remainingAmount) }}
          </span>
        </div>
      </div>

      <!-- Divider Total -->
      <hr class="border-t-2 border-dashed border-slate-100" />

      <!-- Section 3: Total -->
      <div class="flex items-center justify-between gap-4">
        <span class="font-bold text-slate-900">Total Keseluruhan</span>
        <span class="text-lg font-bold text-emerald-600">
          {{ formatCurrency(props.totalAmount ?? 0) }}
        </span>
      </div>

      <!-- Alert DP -->
      <div
        v-if="props.paymentMethodLabel === 'DP'"
        class="mt-2 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-800"
      >
        <Icon
          name="heroicons:information-circle-20-solid"
          class="h-5 w-5 shrink-0 text-amber-500 mt-0.5"
        />
        <p class="text-xs leading-relaxed">
          Ini adalah pembayaran
          <span class="font-semibold">Down Payment (DP)</span>. Untuk pelunasan
          silakan berdiskusi dengan penjual.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatCurrency } from "~/utils"

const props = defineProps<{
  invoiceNumber?: string
  productTitle?: string
  quantity?: number
  totalAmount?: number
  paymentMethodLabel: string
  paymentDueAmount: number
  remainingAmount: number
}>()
</script>
