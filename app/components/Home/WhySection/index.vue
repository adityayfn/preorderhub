<template>
  <!-- Why Choose Us Section -->
  <div
    class="py-16 px-5 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50"
    id="why-us"
  >
    <div class="max-w-6xl mx-auto">
      <div class="title mb-4 text-center">
        <h1 class="text-3xl font-bold text-gray-800">Mengapa Pilih Kami?</h1>
        <p class="text-gray-600 mt-2">
          Solusi lengkap untuk kebutuhan pre-order Anda
        </p>
      </div>
      <div
        class="flex flex-col md:flex-row flex-wrap gap-6 mt-12 justify-center items-center"
      >
        <div
          v-for="(item, index) in WHY_US_DATA"
          :key="item.title"
          class="flex-1 min-w-[240px] max-w-sm"
          :class="[
            'bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all border-l-4',
            colorClasses[index]?.border,
          ]"
        >
          <div
            :class="[
              'w-12 h-12 rounded-lg flex items-center justify-center mb-4',
              colorClasses[index]?.bg,
            ]"
          >
            <Icon
              :name="item.icon"
              :class="colorClasses[index]?.icon"
              size="24"
            />
          </div>
          <h3 class="font-bold text-gray-800 mb-2">{{ item.title }}</h3>
          <p class="text-gray-600 text-sm">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
type WhyUsItem = {
  title: string
  description: string
  icon: string
}

const WHY_US_DATA: WhyUsItem[] = [
  {
    title: "Efisien",
    description:
      "Tidak perlu kombinasi chat, spreadsheet, dan form terpisah. Semua dalam satu platform.",
    icon: "material-symbols:check-circle",
  },
  {
    title: "Otomatis",
    description:
      "Rekap ukuran dan jumlah pesanan dilakukan secara otomatis. Hemat waktu dan tenaga.",
    icon: "material-symbols:auto-awesome",
  },
  {
    title: "Transparansi",
    description:
      "Pembeli dapat memantau status pesanan melalui invoice real-time kapan saja.",
    icon: "material-symbols:visibility",
  },
  {
    title: "Dashboard",
    description:
      "Penjual dapat mengelola seluruh proses pre-order dalam satu dashboard powerful.",
    icon: "material-symbols:dashboard",
  },
]

type ColorClass = {
  border: string
  bg: string
  icon: string
}

const colorClasses: ColorClass[] = [
  {
    border: "border-blue-500",
    bg: "bg-blue-100",
    icon: "text-blue-600",
  },
  {
    border: "border-indigo-500",
    bg: "bg-indigo-100",
    icon: "text-indigo-600",
  },
  {
    border: "border-purple-500",
    bg: "bg-purple-100",
    icon: "text-purple-600",
  },
  {
    border: "border-pink-500",
    bg: "bg-pink-100",
    icon: "text-pink-600",
  },
]
</script>
