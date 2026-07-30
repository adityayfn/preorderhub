<template>
  <div
    v-if="alert"
    class="fixed right-4 top-4 z-99 max-w-sm rounded-2xl border px-4 py-3 shadow-lg"
    :class="
      alert.type === 'success'
        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
        : 'border-rose-200 bg-rose-50 text-rose-700'
    "
  >
    <p class="text-sm font-semibold">{{ alert.title }}</p>
    <p class="mt-1 text-sm">{{ alert.message }}</p>
  </div>
</template>

<script setup lang="ts">
interface AlertProps {
  alert: {
    type: "success" | "error"
    title: string
    message: string
  } | null
}

const props = defineProps<AlertProps>()
</script>
