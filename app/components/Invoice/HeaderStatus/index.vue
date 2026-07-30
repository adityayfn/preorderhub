<template>
  <div
    class="flex flex-col gap-3 rounded-xl border p-5 transition-all duration-300"
    :class="[statusConfig.bg, statusConfig.border]"
  >
    <!-- Header & Icon -->
    <div class="flex items-center justify-between">
      <p
        class="text-xs font-bold uppercase tracking-[0.15em] opacity-80"
        :class="statusConfig.text"
      >
        Status Pembayaran
      </p>

      <!-- Icones (Nuxt Icon) -->
      <Icon
        :name="statusConfig.iconName"
        class="h-6 w-6"
        :class="statusConfig.iconColor"
      />
    </div>

    <!-- Content -->
    <div>
      <p class="text-xl font-bold capitalize" :class="statusConfig.text">
        {{ props.paymentState }}
      </p>
      <p class="mt-1 text-sm opacity-80" :class="statusConfig.text">
        {{ props.description }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue"

const props = defineProps<{
  paymentState: string
  description: string
}>()

const normalizedState = computed(() => props.paymentState.toLowerCase())

// Konfigurasi warna & icon dinamis
const statusConfig = computed(() => {
  switch (normalizedState.value) {
    case "paid":
      return {
        bg: "bg-emerald-50",
        border: "border-emerald-200",
        text: "text-emerald-800",
        iconColor: "text-emerald-500",
        iconName: "heroicons:check-circle-20-solid",
      }
    case "partial":
      return {
        bg: "bg-blue-50",
        border: "border-blue-200",
        text: "text-blue-800",
        iconColor: "text-blue-500",
        iconName: "heroicons:chart-pie-20-solid",
      }
    case "rejected":
      return {
        bg: "bg-rose-50",
        border: "border-rose-200",
        text: "text-rose-800",
        iconColor: "text-rose-500",
        iconName: "heroicons:x-circle-20-solid",
      }
    case "pending":
    default:
      return {
        bg: "bg-amber-50",
        border: "border-amber-200",
        text: "text-amber-800",
        iconColor: "text-amber-500",
        iconName: "heroicons:clock-20-solid",
      }
  }
})
</script>
