<template lang="">
  <div class="product">
    <div
      class="product-card rounded-lg shadow-md hover:shadow-xl w-40 md:w-52 h-80 flex flex-col gap-3 transition-all duration-300 cursor-pointer hover:-translate-y-2 bg-white overflow-hidden border border-gray-100"
    >
      <!-- Product Image with Overlay -->
      <div class="product-image relative overflow-hidden group h-40">
        <img
          :src="props.product.image"
          alt="Product Image"
          class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 rounded-t-lg"
        />
        <!-- Badge -->
        <div
          class="absolute top-2 right-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md"
        >
          {{ props.product.status === "ACTIVE" ? "Open PO" : "Closed PO" }}
        </div>
        <div
          class="absolute bottom-0 p-1 text-xs font-semibold w-full"
          :class="deadlineStatus?.class"
        >
          <span>⏳</span>
          {{ deadlineStatus?.text }}
        </div>
      </div>

      <!-- Product Details -->
      <div
        class="product-details px-3 pb-3 flex flex-col gap-2 justify-between min-h-36"
      >
        <h2 class="product-name font-bold text-sm text-gray-800">
          {{ product.title }}
        </h2>

        <!-- Price Section -->
        <div>
          <p class="product-price font-bold text-blue-600 text-lg">
            {{ formatCurrency(product.price) }}
          </p>
        </div>

        <!-- Button -->
        <button
          class="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 mt-1 p-2 rounded-md text-white text-sm font-semibold transition-all duration-200 hover:shadow-lg w-full active:scale-95 cursor-pointer"
          @click="$router.push(`/p/${product.slug}`)"
        >
          Lihat Detail
        </button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { Product } from "@prisma/client"
import { formatCurrency } from "~/utils/"
const props = defineProps<{
  product: Product
}>()

const { getDeadlineStatus } = useDeadline()

const deadlineStatus = computed(() => {
  if (!props.product) return null

  return getDeadlineStatus(props.product.deadline)
})
</script>
