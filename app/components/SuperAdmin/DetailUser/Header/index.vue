<template lang="">
  <section class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
    <div
      class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between"
    >
      <div class="flex items-start gap-4">
        <div
          class="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-lg font-semibold text-blue-700"
        >
          {{ initials }}
        </div>
        <div>
          <h2 class="text-xl font-semibold text-slate-900">
            {{ props.user?.name }}
          </h2>
          <p class="mt-1 text-sm text-slate-600">{{ props.user?.email }}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <span
              class="rounded-full bg-violet-100 px-2.5 py-1 text-xs font-medium text-violet-700"
            >
              {{ props.user?.role }}
            </span>
            <span
              class="rounded-full px-2.5 py-1 text-xs font-medium"
              :class="
                props.user?.status === 'ACTIVE'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-rose-100 text-rose-700'
              "
            >
              {{ props.user?.status }}
            </span>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <p class="text-sm text-slate-500">Terdaftar sejak</p>
        <p class="mt-1 font-semibold text-slate-900">
          {{ formatDate(props.user?.createdAt) }}
        </p>
        <p class="mt-2 text-sm text-slate-500">
          Total produk: {{ products.length }}
        </p>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
const props = defineProps<{
  user: {
    name: string
    email: string
    role: string
    status: string
    createdAt: string | Date
  } | null
  products: any[]
}>()

const initials = computed(() => {
  return props.user?.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
})

const formatDate = (date: string) => {
  if (!date) return "-"
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
    timeZoneName: "short",
  }).format(new Date(date))
}
</script>
<style lang=""></style>
