<template>
  <div
    class="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-50 to-blue-50 px-4 py-10"
  >
    <div
      class="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl"
    >
      <!-- Icon -->
      <div class="flex justify-center">
        <div
          class="flex h-24 w-24 items-center justify-center rounded-full bg-amber-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-12 w-12 text-amber-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4z"
            />

            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9.5 12.5l1.5 1.5 3.5-4"
            />
          </svg>
        </div>
      </div>

      <!-- Title -->
      <div class="mt-6 text-center">
        <span
          class="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
        >
          PreorderHub
        </span>

        <h1 class="mt-4 text-3xl font-bold text-slate-900">
          Akun Dinonaktifkan
        </h1>

        <p class="mt-4 leading-relaxed text-slate-600">
          Akun Anda saat ini tidak dapat mengakses dashboard karena telah
          dinonaktifkan oleh admin.
        </p>
      </div>

      <!-- Information Card -->
      <div class="mt-8 rounded-2xl bg-slate-50 p-5">
        <h2 class="font-semibold text-slate-900">
          Apa yang dapat Anda lakukan?
        </h2>

        <ul class="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
          <li>• Hubungi admin untuk mengetahui alasan penonaktifan akun.</li>

          <li>
            • Setelah akun diaktifkan kembali, Anda dapat login seperti biasa.
          </li>

          <li>
            • Jika Anda merasa ini merupakan kesalahan, silakan segera
            menghubungi admin.
          </li>
        </ul>
      </div>

      <!-- Actions -->
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          :href="whatsappLink"
          target="_blank"
          class="flex-1 rounded-2xl bg-blue-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
        >
          Hubungi Admin
        </a>

        <NuxtLink
          to="/"
          class="flex-1 rounded-2xl border border-slate-300 px-5 py-3 text-center font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Kembali ke Beranda
        </NuxtLink>
      </div>

      <p class="mt-6 text-center text-xs text-slate-400">
        Jika Anda sudah menghubungi admin, silakan coba login kembali setelah
        akun diaktifkan.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const adminWhatsapp = "6289675601599"

const whatsappLink = computed(() => {
  return `https://wa.me/${adminWhatsapp}?text=Halo%20Admin,%20akun%20PreorderHub%20saya%20sedang%20dinonaktifkan.%20Mohon%20bantuannya.`
})
</script>
