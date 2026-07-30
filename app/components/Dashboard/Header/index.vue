<template lang="">
  <div class="flex justify-between">
    <p class="text-sm font-medium text-blue-600">Dashboard User</p>
    <p class="text-sm font-semibold text-slate-900">
      Selamat Datang, {{ user?.name ?? "Pengguna" }}
    </p>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{
  user: {
    name: string
  } | null
}>()
</script>
<style lang=""></style>
