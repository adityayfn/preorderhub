<template>
  <div class="p-5 pt-16 pb-16 bg-gray-50" id="products">
    <div class="max-w-6xl mx-auto">
      <div class="title mb-4">
        <h1 class="text-3xl font-bold text-gray-800">Pre-order Aktif</h1>
        <p class="text-gray-600 mt-2">
          Produk terbaru dan terpopuler yang tersedia untuk pre-order
        </p>
      </div>
      <div class="flex flex-wrap justify-center gap-6 mt-10">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
        <LoadingProductCardSkeleton
          v-if="products.length === 0"
          v-for="four in 4"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from "@prisma/client"

const props = defineProps<{
  products: Product[]
}>()
</script>
