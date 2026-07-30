<template>
  <div class="py-16 px-5 bg-white">
    <div class="max-w-6xl mx-auto">
      <div class="title mb-4 text-center">
        <h1 class="text-3xl font-bold text-gray-800">Cara Pemesanan</h1>
        <p class="text-gray-600 mt-2">
          Proses pemesanan yang mudah dan transparan dalam 4 langkah sederhana
        </p>
      </div>

      <div class="cara-pemesanan mt-12">
        <div
          class="flex flex-col md:flex-row flex-wrap gap-8 justify-center items-center"
        >
          <div
            v-for="(how, index) in HOWS_DATA"
            :key="how.id"
            class="step relative flex-1 min-w-[240px] max-w-sm"
          >
            <div
              :class="[
                'bg-gradient-to-br text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow',
                cardClasses[index]?.gradient,
              ]"
            >
              <div class="absolute -top-6 left-1/2 -translate-x-1/2">
                <div
                  :class="[
                    'w-12 h-12 rounded-full flex items-center justify-center font-bold text-white border-4 border-white shadow-lg',
                    cardClasses[index]?.circle,
                  ]"
                >
                  {{ index + 1 }}
                </div>
              </div>
              <div class="mt-4">
                <Icon
                  :name="how.icon"
                  style="color: white"
                  size="40"
                  class="mb-3"
                />
                <h3 class="font-bold text-lg mb-2">{{ how.title }}</h3>
                <p class="text-blue-100 text-sm">
                  {{ how.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
type StepPemasanan = {
  id: string
  title: string
  description: string
  icon: string
}

const HOWS_DATA: StepPemasanan[] = [
  {
    id: "pilih-produk",
    title: "Pilih Produk",
    description:
      "Telusuri katalog produk kami dan pilih item yang ingin Anda pesan.",
    icon: "material-symbols:shopping-cart",
  },
  {
    id: "isi-formulir",
    title: "Isi Formulir",
    description:
      "Isi formulir pemesanan dengan informasi yang diperlukan, termasuk jumlah dan ukuran.",
    icon: "material-symbols:edit",
  },
  {
    id: "pembayaran",
    title: "Pembayaran",
    description:
      "Konfirmasikan pesanan Anda dan lakukan pembayaran melalui metode yang tersedia.",
    icon: "material-symbols:attach-money",
  },
  {
    id: "konfirmasi",
    title: "Konfirmasi",
    description:
      "Upload bukti pembayaran Anda untuk menyelesaikan proses pemesanan.",
    icon: "material-symbols:upload",
  },
]

interface CardClass {
  gradient: string
  circle: string
}

const cardClasses: CardClass[] = [
  {
    gradient: "from-blue-600 to-blue-700",
    circle: "bg-blue-600",
  },
  {
    gradient: "from-indigo-600 to-indigo-700",
    circle: "bg-indigo-600",
  },
  {
    gradient: "from-purple-600 to-purple-700",
    circle: "bg-purple-600",
  },
  {
    gradient: "from-pink-600 to-pink-700",
    circle: "bg-pink-600",
  },
]
</script>
