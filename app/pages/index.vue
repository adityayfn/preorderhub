<template lang="">
  <div>
    <HomeHero />

    <HomeProductSection :products="products" />

    <HomeHowSection />

    <HomeWhySection />

    <HomeInvoiceSection />

    <HomeContactSection />

    <HomeFooter />
  </div>
</template>
<script setup lang="ts">
import type { Product } from "@prisma/client"

const products = ref<Product[]>([])

const getAllProducts = async () => {
  try {
    const res = await $fetch<{
      success: boolean
      data: Product[]
    }>("/api/products")

    return res.data ?? []
  } catch (error) {
    console.error(error)
    return []
  }
}

onMounted(async () => {
  products.value = await getAllProducts()
})
</script>
