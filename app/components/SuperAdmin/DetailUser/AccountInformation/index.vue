<template lang="">
  <section class="flex flex-col gap-6 lg:flex-row">
    <!-- Account Information -->
    <div
      class="flex-1 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
    >
      <h3 class="text-lg font-semibold text-slate-900">Informasi Akun</h3>

      <dl class="mt-4 space-y-3 text-sm text-slate-600">
        <div class="flex justify-between gap-4 border-b border-slate-100 pb-3">
          <dt class="font-medium text-slate-500">Nama</dt>

          <dd class="text-right font-medium text-slate-900">
            {{ props.user?.name }}
          </dd>
        </div>

        <div class="flex justify-between gap-4 border-b border-slate-100 pb-3">
          <dt class="font-medium text-slate-500">Email</dt>

          <dd class="text-right font-medium text-slate-900">
            {{ props.user?.email }}
          </dd>
        </div>

        <div class="flex justify-between gap-4 border-b border-slate-100 pb-3">
          <dt class="font-medium text-slate-500">Role</dt>

          <dd class="text-right font-medium text-slate-900">
            {{ props.user?.role }}
          </dd>
        </div>

        <div class="flex justify-between gap-4 border-b border-slate-100 pb-3">
          <dt class="font-medium text-slate-500">Status</dt>

          <dd class="text-right font-medium text-slate-900">
            {{ props.user?.status }}
          </dd>
        </div>

        <div class="flex justify-between gap-4 pb-3">
          <dt class="font-medium text-slate-500">WhatsApp</dt>

          <dd class="text-right font-medium text-slate-900">
            {{ props.user?.whatsapp ?? "Belum ditambahkan" }}
          </dd>
        </div>
      </dl>

      <div class="mt-6 border-t border-slate-100 pt-6">
        <button
          class="w-full rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700 cursor-pointer"
          @click="emit('update:modelValue', true)"
        >
          {{ user.status === "ACTIVE" ? "Nonaktifkan User" : "Aktifkan User" }}
        </button>

        <p class="mt-2 text-xs text-slate-500">
          User tidak dapat login dan mengakses dashboard setelah dinonaktifkan.
        </p>
      </div>
    </div>

    <!-- Summary -->
    <div
      class="w-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 lg:w-80"
    >
      <h3 class="text-lg font-semibold text-slate-900">Ringkasan</h3>

      <div class="mt-4 space-y-3 text-sm text-slate-600">
        <div class="rounded-xl bg-slate-50 p-4">
          <p class="text-slate-500">Jumlah Produk</p>

          <p class="mt-1 text-2xl font-semibold text-slate-900">
            {{ props.user?.products?.length ?? 0 }}
          </p>
        </div>

        <div class="rounded-xl bg-emerald-50 p-4">
          <p class="text-emerald-700">Produk Aktif</p>

          <p class="mt-1 text-2xl font-semibold text-emerald-600">
            {{ activeProducts ?? 0 }}
          </p>
        </div>

        <div class="rounded-xl bg-amber-50 p-4">
          <p class="text-amber-700">Produk Ditutup</p>

          <p class="mt-1 text-2xl font-semibold text-amber-600">
            {{ closedProducts ?? 0 }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import type { Prisma } from "@prisma/client"

type UserWithProducts = Prisma.UserGetPayload<{
  include: {
    products: true
  }
}>
const props = defineProps<{
  user: UserWithProducts
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: "suspendedUser"): void
  (e: "update:modelValue", value: boolean): void
}>()

const activeProducts = computed(() => {
  return props.user?.products?.filter((item) => item.status === "ACTIVE").length
})

const closedProducts = computed(() => {
  return props.user?.products?.filter((item) => item.status === "CLOSED").length
})

// const toggle = () => {
//   emit("suspendedUser")
// }
</script>
<style lang=""></style>
