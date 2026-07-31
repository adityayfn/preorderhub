<template lang="">
  <div class="mt-6 flex flex-col gap-4">
    <div class="rounded-2xl bg-slate-50 p-4">
      <p class="text-sm text-slate-500">Nama</p>
      <p class="mt-1 font-semibold text-slate-900">
        {{ props.user?.name }}
      </p>
    </div>
    <div class="rounded-2xl bg-slate-50 p-4">
      <p class="text-sm text-slate-500">Whatsapp</p>
      <p class="mt-1 font-semibold text-slate-900">
        {{ props.user?.whatsapp }}
      </p>
    </div>
    <div class="rounded-2xl bg-slate-50 p-4">
      <p class="text-sm text-slate-500">Email</p>
      <p class="mt-1 font-semibold text-slate-900">
        {{ props.user?.email }}
      </p>
    </div>
    <div class="rounded-2xl bg-slate-50 p-4">
      <p class="text-sm text-slate-500">Role & Status</p>
      <p class="mt-1 font-semibold text-slate-900">
        {{ formatRole(props.user?.role) }} •
        {{ formatStatus(props.user?.status) }}
      </p>
    </div>
    <div class="rounded-2xl bg-slate-50 p-4">
      <p class="text-sm text-slate-500">Terdaftar sejak</p>
      <p class="mt-1 font-semibold text-slate-900">
        {{ formatDate(props.user?.createdAt) }}
      </p>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { Product, User } from "@prisma/client"
import { formatDate, formatRole, formatStatus } from "~/utils"

type UserWithProducts = User & {
  products: Product[]
}

const props = defineProps<{
  user: UserWithProducts | null
}>()
</script>
<style lang=""></style>
