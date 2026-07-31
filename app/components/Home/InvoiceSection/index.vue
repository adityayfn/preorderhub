<template>
  <section
    class="py-16 px-5 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50"
  >
    <div class="max-w-5xl mx-auto">
      <div
        class="rounded-[32px] border border-slate-200 bg-white/90 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] p-8 md:p-10"
      >
        <div class="text-center max-w-2xl mx-auto">
          <div
            class="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700"
          >
            Cek Invoice
          </div>
          <h2 class="mt-4 text-3xl font-bold text-slate-900">
            Sudah melakukan pemesanan?
          </h2>
          <p class="mt-3 text-lg text-slate-600 leading-8">
            Masukkan nomor invoice Anda untuk melanjutkan ke halaman status
            pesanan.
          </p>

          <div class="mt-6 flex flex-col sm:flex-row gap-3">
            <input
              v-model="invoiceInput"
              type="text"
              placeholder="Contoh: PO-20260731-0000"
              @keyup.enter="handleCheckInvoice"
              class="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm outline-none ring-0 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <!-- 🎨 TOMBOL DENGAN UX LOADING & INTERACTIVE STATE -->
            <button
              @click="handleCheckInvoice"
              type="button"
              :disabled="isLoading || !invoiceInput?.trim()"
              class="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer sm:w-auto w-full"
            >
              <!-- Icon Spinner saat Loading -->
              <svg
                v-if="isLoading"
                class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>

              <span>{{ isLoading ? "Mencari..." : "Cek Status" }}</span>
            </button>
          </div>

          <p class="mt-3 text-sm text-slate-500">
            Contoh format: PO-20260731-0000
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue"

const invoiceInput = ref("")
const isLoading = ref(false)

const handleCheckInvoice = () => {
  const cleanInvoice = invoiceInput.value?.trim()
  if (!cleanInvoice) return

  isLoading.value = true
  const formattedInvoice = cleanInvoice.replace(/^#/, "")

  // Berikan sedikit jeda animasi (misal 500ms) agar transisi loading terasa natural oleh user
  setTimeout(() => {
    navigateTo(`/invoice?invoice=${formattedInvoice}`)
  }, 500)
}
</script>
