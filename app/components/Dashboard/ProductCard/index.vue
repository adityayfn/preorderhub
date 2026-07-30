<template lang="">
  <div
    class="flex flex-col overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 gap-4"
  >
    <!-- Bagian Atas: Gambar & Info Utama -->
    <div class="flex flex-col sm:flex-row gap-4">
      <!-- Gambar Produk -->
      <div
        class="overflow-hidden rounded-xl bg-slate-100 sm:w-40 sm:h-40 flex-shrink-0"
      >
        <img
          :src="product.image!"
          :alt="product.title"
          class="h-48 sm:h-full w-full object-cover"
        />
      </div>

      <!-- Detail Teks & Status -->
      <div class="flex flex-1 flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="text-base font-semibold text-slate-900 leading-snug">
                {{ product.title }}
              </h3>
              <p class="text-xs text-slate-400 mt-0.5">/{{ product.slug }}</p>
            </div>

            <span
              class="rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap"
              :class="
                product.status === 'ACTIVE'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-slate-100 text-slate-700'
              "
            >
              {{ product.status }}
            </span>
          </div>

          <!-- Deskripsi -->
          <p
            v-if="product.description"
            class="mt-2 line-clamp-2 text-xs sm:text-sm text-slate-600"
          >
            {{ product.description }}
          </p>
        </div>
      </div>
    </div>

    <!-- Bagian Tengah: Grid Informasi (Harga, Deadline, Pembayaran, DP) -> Dibuat 2x2 agar tidak bertabrakan -->
    <div
      class="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl bg-slate-50 p-3.5"
    >
      <div>
        <p
          class="text-[10px] font-medium uppercase tracking-wider text-slate-400"
        >
          Harga
        </p>
        <p
          class="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900 truncate"
        >
          {{ formatCurrency(product.price) }}
        </p>
      </div>

      <div>
        <p
          class="text-[10px] font-medium uppercase tracking-wider text-slate-400"
        >
          Deadline
        </p>
        <p
          class="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900 truncate"
        >
          {{ formatDate(product.deadline) }}
        </p>
      </div>

      <div>
        <p
          class="text-[10px] font-medium uppercase tracking-wider text-slate-400"
        >
          Pembayaran
        </p>
        <p
          class="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900 truncate"
        >
          {{ product.paymentMode }}
        </p>
      </div>

      <div>
        <p
          class="text-[10px] font-medium uppercase tracking-wider text-slate-400"
        >
          DP
        </p>
        <p
          class="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900 truncate"
        >
          {{ product.dpPercent ?? 0 }}%
        </p>
      </div>
    </div>

    <!-- Bagian Bawah: Tombol Aksi -->
    <div
      class="flex items-center justify-end gap-2 pt-1 border-t border-slate-100"
    >
      <button
        @click="emit('edit', product)"
        class="rounded-xl border border-blue-200 bg-blue-50/50 px-4 py-2 text-xs sm:text-sm font-semibold text-blue-600 transition hover:bg-blue-100 cursor-pointer"
      >
        Edit Produk
      </button>

      <NuxtLink
        :to="`/p/${props.product.slug}`"
        target="_blank"
        class="rounded-xl border border-slate-200 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
        >Lihat Halaman</NuxtLink
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from "@prisma/client"
import { formatCurrency, formatDate } from "~/utils/"

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  (e: "edit", product: Product): void
}>()
</script>

<style lang=""></style>
