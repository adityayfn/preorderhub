<template lang="">
  <section class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
    <div class="mb-4 flex items-center justify-between">
      <h3 class="text-lg font-semibold text-slate-900">Produk Milik User</h3>
      <span class="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
        {{ props.products.length }} produk
      </span>
    </div>

    <div
      v-if="props.products.length"
      class="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
    >
      <article
        v-for="product in props.products"
        :key="product.id"
        class="rounded-2xl border border-slate-200 p-4"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <h4 class="font-semibold text-slate-900">
              {{ product.title }}
            </h4>
            <p class="mt-1 text-sm text-slate-500">{{ product.slug }}</p>
          </div>
          <span
            class="rounded-full px-2.5 py-1 text-xs font-medium"
            :class="
              product.status === 'ACTIVE'
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-slate-100 text-slate-700'
            "
          >
            {{ product.status }}
          </span>
        </div>

        <p class="mt-4 text-sm line-clamp-2 text-slate-600 h-10">
          {{ product.description }}
        </p>
        <div class="mt-4 flex items-center justify-between text-sm">
          <span class="font-semibold text-slate-900">
            {{ formatCurrency(product.price) }}
          </span>
          <span class="text-slate-500">{{ product.paymentMode }}</span>
        </div>
      </article>
    </div>

    <div
      v-else
      class="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500"
    >
      User ini belum memiliki produk.
    </div>
  </section>
</template>
<script setup lang="ts">
import type { Product } from "@prisma/client"

const props = defineProps<{
  products: Product[]
}>()

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value)
</script>
<style lang=""></style>
