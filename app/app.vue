<template>
  <div>
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossorigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap"
        rel="stylesheet"
      />
    </Head>

    <div v-if="isLoading">
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm"
      >
        <div class="flex flex-col items-center gap-4">
          <!-- Spinner -->
          <div
            class="h-14 w-14 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"
          />

          <!-- Text -->
          <p class="text-sm font-medium text-slate-600">Memuat...</p>
        </div>
      </div>
    </div>

    <div v-else>
      <NuxtPage />
    </div>
  </div>
</template>

<script setup lang="ts">
const isLoading = ref<boolean>(true)

onMounted(async () => {
  setTimeout(() => {
    isLoading.value = false
  }, 200)
})
</script>

<style>
* {
  scroll-behavior: smooth;
}
.archivo-black-regular {
  font-family: "Archivo Black", sans-serif;
  font-weight: 400;
  font-style: normal;
}
</style>
