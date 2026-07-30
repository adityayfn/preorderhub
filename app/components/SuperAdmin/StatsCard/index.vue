<template lang="">
  <section class="flex flex-col gap-4 md:flex-row md:flex-wrap">
    <div
      class="flex-1 min-w-55 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
    >
      <p class="text-sm text-slate-500">Total User</p>
      <p class="mt-2 text-2xl font-semibold text-slate-900">
        {{ total }}
      </p>
    </div>
    <div
      class="flex-1 min-w-55 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
    >
      <p class="text-sm text-slate-500">Active</p>
      <p class="mt-2 text-2xl font-semibold text-emerald-600">
        {{ active }}
      </p>
    </div>
    <div
      class="flex-1 min-w-55 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
    >
      <p class="text-sm text-slate-500">Admin</p>
      <p class="mt-2 text-2xl font-semibold text-violet-600">
        {{ admin }}
      </p>
    </div>
  </section>
</template>
<script setup lang="ts">
const { total, active, admin } = defineProps<{
  total: number
  active: number
  admin: number
}>()
</script>
<style lang=""></style>
