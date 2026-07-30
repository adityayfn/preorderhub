<template lang="">
  <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <p class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
      Informasi Pembayaran
    </p>
    <div class="mt-4 flex flex-col gap-3 text-sm text-slate-600">
      <div class="flex items-center justify-between gap-4">
        <span>Nama Rekening</span>
        <span class="font-semibold text-slate-900">{{ props.bankOwner }}</span>
      </div>
      <div class="flex items-center justify-between gap-4">
        <span>Nama Bank</span>
        <span class="font-semibold text-slate-900">{{ props.bankName }}</span>
      </div>
      <div class="flex items-center justify-between gap-4">
        <span>Nomor Rekening</span>
        <span class="font-semibold text-slate-900">{{
          props.bankAccount
        }}</span>
      </div>
      <div class="flex items-center justify-center">
        <button
          class="p-2 bg-green-500 rounded-xl text-white font-semibold hover:bg-green-600 cursor-pointer flex items-center justify-between gap-2"
        >
          <Icon name="uil:whatsapp" size="20" />
          Hubungi Penjual
        </button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{
  bankOwner: string
  bankName: string
  bankAccount: string
}>()
</script>
<style lang=""></style>
