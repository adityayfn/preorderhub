<template>
  <div
    class="relative bg-gray-900 text-white min-h-180 md:min-h-175 overflow-hidden flex flex-col"
  >
    <img
      src="/image/hero-background.jpeg"
      alt="Hero Background"
      class="absolute inset-0 w-full h-full object-cover opacity-60"
    />

    <Navbar />

    <div
      class="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-4 py-16 md:py-24 max-w-4xl mx-auto"
    >
      <h1
        class="text-3xl md:text-4xl xl:text-5xl font-black archivo-black-regular leading-tight"
      >
        Kelola dan ikuti pre-order
        <span class="text-blue-400">merchandise</span> dengan lebih mudah.
      </h1>

      <p class="text-gray-200 text-base md:text-xl max-w-2xl mx-auto mt-4">
        Temukan produk pre-order aktif, lakukan pembayaran, dan pantau status
        pesanan melalui invoice.
      </p>

      <div
        class="flex flex-col justify-center items-center gap-4 md:w-3/4 lg:w-2/3 mx-auto mt-8"
      >
        <div
          class="mt-2 flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#products"
            class="bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 hover:scale-105 transition-all flex items-center gap-2 font-medium shadow-lg"
          >
            <Icon name="mdi:arrow-down" size="20" />
            <span>Lihat Pre-Order Aktif</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
